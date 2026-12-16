const React = require('react')

// Bulma 1.0 の自動ダークモードを無効化し，常にライトテーマで表示する
exports.onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: 'ja', 'data-theme': 'light', style: { colorScheme: 'light' } })
  setHeadComponents([
    <meta key="color-scheme" name="color-scheme" content="light only" />,
  ])
}
