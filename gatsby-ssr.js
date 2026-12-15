// Bulma 1.0 の自動ダークモードを無効化し，常にライトテーマで表示する
exports.onRenderBody = ({ setHtmlAttributes }) => {
  setHtmlAttributes({ lang: 'ja', 'data-theme': 'light' })
}
