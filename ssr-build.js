const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')
const React = require('react')
const { renderToString } = require('react-dom/server')

console.log('🏗️  Passo 1: Build do cliente (Vite)...')
execSync('npx vite build', { stdio: 'inherit' })

console.log('🖥️  Passo 2: Build do servidor (SSR)...')
execSync('npx vite build --config vite.ssr.config.js', { stdio: 'inherit' })

console.log('⚛️  Passo 3: Renderização SSR...')
const Modulo = require('./dist-server/server.js')
const App = Modulo.default || Modulo
const html = renderToString(React.createElement(App))

console.log('📄 Passo 4: Injeção no index.html...')
let indexHtml = fs.readFileSync('./dist/index.html', 'utf8')
indexHtml = indexHtml.replace(
  '<div id="root"></div>',
  `<div id="root">${html}</div>`
)
fs.writeFileSync('./dist/index.html', indexHtml)

console.log('✅ SSR concluído com sucesso!')
