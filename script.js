// Supabase 設定
// 1. Supabase ダッシュボードで公開バケットを作成
// 2. 以下のURLと公開キーを設定
// 3. assets テーブルに id, name, category, size, image_url, file_url を登録

const SUPABASE_URL = "https://fcqebihkontpqmdfpitq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_aqIPcgGslDBUmxHa4dwvDA_FfK7OWCP";
const ASSETS_TABLE = "assets";

// Supabase 未設定時のデモ表示
const demoAssets = [
  { name: "Geometry 01", category: "画像", size: "2.4 MB", file_url: "#", image_url: "https://images.unsplash.com/photo-1557683316-973673baf926?w=900&auto=format&fit=crop" },
  { name: "Modern Sans", category: "フォント", size: "840 KB", file_url: "#", image_url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&auto=format&fit=crop" },
  { name: "Interface Set", category: "アイコン", size: "1.2 MB", file_url: "#", image_url: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&auto=format&fit=crop" },
  { name: "Paper Textures", category: "その他", size: "8.6 MB", file_url: "#", image_url: "https://images.unsplash.com/photo-1535909339361-9b77ee1d5b0a?w=900&auto=format&fit=crop" },
  { name: "Gradient Pack", category: "画像", size: "5.1 MB", file_url: "#", image_url: "https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=900&auto=format&fit=crop" },
  { name: "Grid Elements", category: "アイコン", size: "940 KB", file_url: "#", image_url: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900&auto=format&fit=crop" },
  { name: "Display Serif", category: "フォント", size: "620 KB", file_url: "#", image_url: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=900&auto=format&fit=crop" },
  { name: "Abstract Forms", category: "画像", size: "3.8 MB", file_url: "#", image_url: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=900&auto=format&fit=crop" }
];

let assets = [...demoAssets];
let selectedCategory = "すべて";

async function loadAssets() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return;

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${ASSETS_TABLE}?select=*&order=created_at.desc`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    if (!response.ok) throw new Error(`Supabase: ${response.status}`);
    const rows = await response.json();
    if (Array.isArray(rows) && rows.length) assets = rows;
  } catch (error) {
    console.error(error);
  }
}

function downloadIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" /></svg>`;
}

function renderAssets() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = assets.filter(asset => {
    const categoryMatch = selectedCategory === "すべて" || asset.category === selectedCategory;
    const searchMatch = !query || `${asset.name} ${asset.category}`.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });

  document.getElementById("assetCount").textContent = `${filtered.length}件`;
  document.getElementById("emptyState").hidden = filtered.length !== 0;

  document.getElementById("assetGrid").innerHTML = filtered.map(asset => `
    <article class="asset-card">
      <div class="asset-preview">
        <img src="${asset.image_url || ""}" alt="" loading="lazy" />
        <span class="asset-type">${escapeHtml(asset.category || "その他")}</span>
      </div>
      <div class="asset-info">
        <div>
          <h3>${escapeHtml(asset.name)}</h3>
          <p>${escapeHtml(asset.size || "")}</p>
        </div>
        <a class="download" href="${asset.file_url || "#"}" download aria-label="${escapeHtml(asset.name)}をダウンロード">
          ${downloadIcon()}
        </a>
      </div>
    </article>
  `).join("");
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}

document.getElementById("searchInput").addEventListener("input", renderAssets);
document.getElementById("filterRow").addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  selectedCategory = button.dataset.category;
  renderAssets();
});

loadAssets().then(renderAssets);
