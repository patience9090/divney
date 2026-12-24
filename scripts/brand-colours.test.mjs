import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const css=fs.readFileSync('src/brand-tokens.css','utf8')
const colors=Object.fromEntries([...css.matchAll(/--brand-([\w-]+):\s*(#[0-9a-f]{6})/ig)].map(([,key,value])=>[key,value.toUpperCase()]))
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
const luminance=channels=>channels.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0)
const contrast=(a,b)=>{const [high,low]=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (high+.05)/(low+.05)}
const mix=(a,b,p)=>a.map((v,i)=>v*p+b[i]*(1-p))
const neutralInk=rgb(css.match(/--neutral-ink:\s*(#[0-9a-f]{6})/i)[1])
const c=Object.fromEntries(Object.entries(colors).map(([key,value])=>[key,rgb(value)]))
test('all six confirmed colours are centralised',()=>{
 assert.deepEqual(colors,{burgundy:'#800020','deep-burgundy':'#4A0018',orange:'#FF7900','light-orange':'#FFAA45',ivory:'#FFF8F2',white:'#FFFFFF'})
 const active=['brand-tokens.css','corporate.css','corporate-hero.css','experience.css','brand-theme.css'].map(name=>fs.readFileSync('src/'+name,'utf8')).join('\n')
 const definitions=new Set([...active.matchAll(/(--[\w-]+)\s*:/g)].map(match=>match[1]))
 for(const [,token] of active.matchAll(/var\((--[\w-]+)/g))assert(definitions.has(token),'Undefined active colour/motion token '+token)
})
test('styles use tokens rather than outdated hex or RGB literals',()=>{
 for(const file of fs.readdirSync('src').filter(name=>name.endsWith('.css')&&name!=='brand-tokens.css')){
  const source=fs.readFileSync('src/'+file,'utf8')
  assert.doesNotMatch(source,/#[\da-f]{3,8}\b|rgba?\(/i,'Hardcoded colour in '+file)
 }
})
test('normal text and button colours meet WCAG AA contrast',()=>{
 const pairs=[
  ['Burgundy on ivory',c.burgundy,c.ivory],['Burgundy on white',c.burgundy,c.white],
  ['Deep burgundy on ivory',c['deep-burgundy'],c.ivory],
  ['Neutral paragraph on ivory',mix(neutralInk,c.white,.78),c.ivory],
  ['Orange button text',c['deep-burgundy'],c.orange],
  ['Solid button hover text',c['deep-burgundy'],c['light-orange']],
  ['White on burgundy',c.white,c.burgundy],['Ivory on deep burgundy',c.ivory,c['deep-burgundy']],
  ['Orange on dark navigation',c.orange,c['deep-burgundy']],
  ['Light orange on burgundy dropdown',c['light-orange'],c.burgundy],
  ['White mobile content region',c.white,c['deep-burgundy']],
  ['White tablet content region',c.white,c['deep-burgundy']],
  ['White on translucent header',c.white,mix(c['deep-burgundy'],c.white,.96)],
  ['Light orange navigation hover',c['light-orange'],mix(c['deep-burgundy'],c.white,.96)],
  ['Orange hero label on supplied burgundy negative space',c.orange,c['deep-burgundy']]
 ]
 for(const [label,foreground,background] of pairs){const value=contrast(foreground,background);assert(value>=4.5,`${label}: ${value.toFixed(2)}:1`);console.log(`${label}: ${value.toFixed(2)}:1`)}
})
test('control borders and focus rings meet non-text contrast',()=>{
 assert(contrast(mix(neutralInk,c.ivory,.65),c.ivory)>=3)
 assert(contrast(c.burgundy,c.white)>=3)
 assert(contrast(c['light-orange'],c['deep-burgundy'])>=3)
})
