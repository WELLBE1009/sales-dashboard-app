# vendor

外部サイト（CDN）に頼らず表示するため、見た目とアイコンのファイルをこのフォルダに置いています。

- `tailwind.min.css` … Tailwind CSS v3.4.19 で `index.html` に使われているクラスだけを書き出したもの（MIT License, `LICENSE-tailwindcss`）
- `lucide.min.js` … Lucide v1.92.0 の UMD 版（ISC License, `LICENSE-lucide`）

## index.html のクラスを変えたとき

新しいクラスは `tailwind.min.css` に入っていないので、作り直してください。

```sh
npm install tailwindcss@3
printf '@tailwind base;@tailwind components;@tailwind utilities;' > in.css
npx tailwindcss -c vendor/tailwind.config.js -i in.css -o vendor/tailwind.min.css --minify
```

（`grid-cols-${...}` のように文字列をつなげて作るクラスは自動で拾えないので、`vendor/tailwind.config.js` の `safelist` に入れてください。作り直した後、ファイル先頭のライセンス表記の1行も残してください。）
