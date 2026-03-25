# GitHubへファイルアップロードで登録する手順

## 1. GitHubでリポジトリを作成
- GitHubで新規リポジトリを作成
- リポジトリ名例: `dev-planning-system`
- Public / Private は運用方針に応じて選択

## 2. ファイルアップロード
- リポジトリ画面で `Add file` → `Upload files`
- このプロジェクトフォルダ内のファイルとフォルダをまとめてドラッグ
- `Commit changes` を押す

## 3. Vercelで公開
- Vercel にログイン
- `Add New...` → `Project`
- GitHub リポジトリを選択
- Framework Preset は `Next.js`
- `Deploy`

## 4. 初回公開後に確認すること
- `/projects` が表示されるか
- `/projects/p1/reports` が表示されるか
- 文字化けがないか

## 5. 更新方法
- GitHub の `Upload files` で差し替え
- Vercel は自動で再デプロイ

## 6. 注意点
- ルート直下に `package.json` があること
- `app` フォルダが含まれていること
- SQL や docs も一緒にアップロードしておくと運用しやすい
