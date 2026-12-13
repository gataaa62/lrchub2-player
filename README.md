# LRCHub2プレーヤー 外部ホスティング用

## まず埋め込み再生だけ試す（GitHub Pages）
1. GitHubで公開リポジトリを新規作成する（例: `lrchub2-player`）
2. `index.html` をリポジトリ直下にアップロードする
3. リポジトリの Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `(root)` にして保存
4. 数分後 `https://<ユーザー名>.github.io/lrchub2-player/` を開く
5. 「歌詞と動画を直接指定する」からYouTube URLとLRCを入れて、埋め込み再生できるか確認する

## 検索・歌詞取得も使う（Cloudflare Workersプロキシ）
LRCHub2 APIはCORSヘッダーを返さないため、外部ドメインからは検索・取得が遮断されます。

1. Cloudflareダッシュボード → Workers & Pages → Create → Worker を作成
2. コードを `worker.js` の内容に置き換えて Deploy
3. 発行された `https://xxxx.workers.dev/` の後ろに `?url=` を付けたものを、プレーヤーの「接続設定 → CORSプロキシURL」に設定する
   例: `https://xxxx.workers.dev/?url=`
4. もう一度検索する

## 注意
- このページはLRCHub2専用です。プチリリ取得はSDKライセンスをサーバー側に置く必要があるため、静的ホスティングには含めていません。
- GitHub Pagesに置いたページは公開状態になります（URLを知っていれば誰でも開けます）。
