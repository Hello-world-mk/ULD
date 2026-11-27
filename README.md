# ULD — 素材配布サイト

HTML / CSS / JavaScript だけで動作する、公共向け素材配布サイトです。

## Supabase の設定

1. Supabaseで公開バケット（例：`assets`）を作成します。
2. `assets` テーブルを作成します。

推奨カラム：

- `id`：UUID（主キー）
- `name`：text
- `category`：text
- `size`：text
- `image_url`：text
- `file_url`：text
- `created_at`：timestamptz（デフォルトは `now()`）

3. `script.js` の以下を設定します。

```js
const SUPABASE_URL = "https://xxxx.supabase.co";
const SUPABASE_ANON_KEY = "公開可能な anon key";
```

4. ストレージバケットとテーブルで公開読み取りを許可し、管理者からのみアップロードできるポリシーを設定します。

設定前はデモ素材を表示します。
