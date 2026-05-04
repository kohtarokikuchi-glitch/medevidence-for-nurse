# メドエビデンス 看護師向けLP（A/B並列）

中堅期（3-5年目）の病棟看護師に向けたメドエビデンス紹介LP。
A/B 2案を並列稼働させ、Google広告経由でCVRを比較する。

## 構成

- `/a` メインコピーA: 「医師に聞きにくい機序を、業務中の数分で。」
- `/b` メインコピーB: 「あなたの判断を、文献で裏付ける。」
- `/` は `/a` にリダイレクト

## 技術スタック

- Vite 5 + React 18 + TypeScript
- Tailwind CSS（CDN）
- lucide-react / framer-motion
- Vercel デプロイ
- gtag.js（Google広告コンバージョン計測）

## ローカル起動

```bash
npm install
npm run dev
# http://localhost:3000/a または /b
```

## デプロイ

```bash
npm run build
vercel --prod
```

## ディレクトリ

```
medevidence-for-nurse/
├── App.tsx              variant判定 + セクション組み立て
├── components/          各セクション
├── lib/gtag.ts          CTAクリック計測ヘルパー
├── public/              アセット（hero / screenshots / logo）
├── index.html           gtag埋め込み + メタ
├── vercel.json          SPA rewrites
└── ...
```

## 計測

- メインCV「新規登録完了」: Webアプリ側で発火（既存ラベル `SC58COuGzJAcEIfu9Z9C`）。LP側からは送信しない。
- サブCV「LP CTA クリック（看護師LP）」: LP内のCTAクリックで `AW-17783682823/ccuTCJPYkaccEIfu9Z9C` を発火。

## 関連ドキュメント

- 要件定義: `medevidence-GTM/google-ads/creatives/lp-v1-requirements.md`
- ワイヤーフレーム: `medevidence-GTM/google-ads/creatives/lp-v1-wireframe.md`
- ICP / Positioning / Messaging: `medevidence-GTM/strategy/`
