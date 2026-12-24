import fs from 'node:fs'
import { createServer } from 'vite'
import { renderToString } from 'react-dom/server'
import React from 'react'
import { MemoryRouter } from 'react-router-dom'
const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try {
 const {default:App}=await server.ssrLoadModule('/src/App.jsx')
 const {pageMetadata,productionUrl}=await server.ssrLoadModule('/src/data/site.js')
 const template=fs.readFileSync('dist/index.html','utf8')
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 for(const [path,meta] of Object.entries(pageMetadata)){
  let html=template.replace('<div id="root"></div>',`<div id="root" data-rendered-path="${path}">${renderToString(React.createElement(MemoryRouter,{initialEntries:[path]},React.createElement(App)))}</div>`)
  html=html.replace(/<title>.*?<\/title>/,`<title>${escape(meta.title)}</title>`)
  for(const key of ['description','og:description','twitter:description'])html=html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`),`$1${escape(meta.description)}`)
  for(const key of ['og:title','twitter:title'])html=html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`),`$1${escape(meta.title)}`)
  html=html.replace(/(<link rel="canonical" href=")[^"]*/,`$1${productionUrl}${path}`).replace(/(<meta property="og:url" content=")[^"]*/,`$1${productionUrl}${path}`)
  if(path.includes('digital-freedom-accelerator'))html=html.replace('</head>',`<script id="program-schema" type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Course',name:'Irresistible 30-Day Digital Freedom Accelerator',description:meta.description,provider:{'@type':'Organization',name:'Deravin Global Limited',url:productionUrl},url:productionUrl+path})}</script></head>`)
  const directory=path==='/'?'dist':`dist${path}`
  fs.mkdirSync(directory,{recursive:true});fs.writeFileSync(`${directory}/index.html`,html)
  // Vite's clean-URL fallback resolves /about.html before the SPA index.
  if(path!=='/')fs.writeFileSync(`dist${path}.html`,html)
 }
 console.log(`Pre-rendered ${Object.keys(pageMetadata).length} pages with route-specific SEO.`)
}finally{await server.close()}
