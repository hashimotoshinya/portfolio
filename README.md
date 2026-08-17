# Shinya Hashimoto Portfolio

橋本伸也のWebエンジニア向けポートフォリオサイトです。Nuxt 4、Vue 3、TypeScript、Tailwind CSSで制作します。

現在はPhase 1の初期構成です。各セクションや制作実績の本実装は、Phase 2以降で追加します。

## 必要な環境

* Node.js 24.11以上
* npm 11以上

Nuxt 4.5.1はNode.js 24.11以上を要求します。Node.jsのバージョンは次のコマンドで確認できます。

```bash
node --version
npm --version
```

## 初回セットアップ

```bash
npm install
```

## 開発サーバーの起動

```bash
npm run dev
```

起動後、表示されたURLをブラウザで開きます。通常は `http://localhost:3000` です。

## 品質確認

次のコマンドで、コード品質、型、テスト、production buildを確認できます。

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## ディレクトリ構成

```text
app/
  assets/css/        Tailwind CSSの読み込み
  components/
    layout/          ヘッダー・フッター
    sections/        トップページの各セクション
    ui/              再利用するUI部品
data/                プロフィール・スキル・制作実績・経歴のデータ
types/               データの型定義
tests/               Vitestのテスト
public/images/       公開可能な画像
```

作業の目的や判断の記録は[worklog.md](./worklog.md)にまとめます。
