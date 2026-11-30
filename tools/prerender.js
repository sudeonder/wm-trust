// Pre-render the page's math with KaTeX so the site needs no JavaScript for formulas.
const fs = require('fs');
const katex = require('katex');
const file = process.argv[2];
let html = fs.readFileSync(file, 'utf8');
let n = 0;
const opts = { throwOnError: true, output: 'htmlAndMathml' };
html = html.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => { n++; return katex.renderToString(tex.trim(), { ...opts, displayMode: true }); });
html = html.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => { n++; return katex.renderToString(tex.trim(), { ...opts, displayMode: false }); });
fs.writeFileSync(file, html);
console.log('rendered', n, 'formulas');
