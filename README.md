# NEVERT × NextへGo

Node.js 22 系で確認。インストールは npm install、ローカル起動は npm run dev。
スマホをPCと同じWi-Fiにつなぎ、ターミナルに表示される Network のURLを開いてください。ポートは3001です。
PCのブラウザではスマホ専用の案内が出ます。開発者ツールでiPhoneを選択してから再読み込みすると本文も確認できます。

## 内容の変更

- app/profile.js で作品・受賞歴を編集
- app/page.jsx で本文と端末判定を変更
- app/site.css で配色やレイアウトを変更
- app/layout.jsx でサイト名や説明を変更

## 公開

このフォルダを単独のGitリポジトリとしてVercelにインポートします。環境変数は不要です。
本番用の動作確認は npm run build の後に npm start を実行してください。
端末判定をサーバーで行うため静的HTMLへの書き出しには対応していません。
User-Agent による表示の切り替えで、本人確認や認証の機能はありません。
