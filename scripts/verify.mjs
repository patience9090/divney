import { createServer } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try {
 const {default:App}=await server.ssrLoadModule('/src/App.jsx')
 const {MemoryRouter}=await import('react-router-dom')
 const {pageMetadata}=await server.ssrLoadModule('/src/data/site.js')
 const {contactEmail,bookCallUrl,bookDetails}=await server.ssrLoadModule('/src/data/corporate.js')
 const {deliverableDetails}=await server.ssrLoadModule('/src/data/offer.js')
 assert.equal(contactEmail,'deravinglobal@gmail.com')
 assert.equal(bookCallUrl,'https://calendly.com/deravinglobal/30min')
 assert.match(pageMetadata['/'].description,/Deravin Global Limited is registered in the United Kingdom/)
 assert.doesNotMatch(pageMetadata['/'].description,/brand of/)
 const html=fs.readFileSync('index.html','utf8')
 assert.match(html,/"name":"Deravin Global Limited"/)
 assert.match(html,/Deravin Global Limited is registered in the United Kingdom/)
 assert.doesNotMatch(html,/DVG Global is the brand of|\"alternateName\":\"DVG Global\"/)
 assert.match(pageMetadata['/about'].description,/Glory \(Eseme\) Obinwokoye, known as Lady Gyee/)
 const rendered={}
 const validRoutes=new Set([...Object.keys(pageMetadata),'/results','/testimonials','/work-with-us'])
 let count=0, links=0, assets=0
 for(const route of Object.keys(pageMetadata)){
  const markup=renderToStaticMarkup(React.createElement(MemoryRouter,{initialEntries:[route]},React.createElement(App)))
  rendered[route]=markup
  assert.match(markup,/Deravin Global Limited is registered in the United Kingdom/)
  assert.doesNotMatch(markup,/is the brand of/)
  assert.doesNotMatch(markup,/Deravin Global Ltd\.|Glory Obinwokoye|LadyGyee/)
  assert.doesNotMatch(markup,/10,000/,'Outdated founder follower figure')
  assert.match(markup,/src="\/images\/deravin-global-logo-transparent.webp"/,'Approved logo missing')
  const ids=[...markup.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1])
  assert.equal(new Set(ids).size,ids.length,'Duplicate IDs on '+route)
  assert.equal((markup.match(/<h1[ >]/g)||[]).length,1,route+' should have one h1')
  assert.doesNotMatch(markup,/Deviny|DEVINY|Divney|£497|£197|£591|1,603|SUGGESTION|REVIEW &amp; CONFIRM/)
  for(const [,href] of markup.matchAll(/href="([^"#]+)"/g)){
   if(href.startsWith('/')&&!href.includes('.')){assert(validRoutes.has(href.split(/[?#]/)[0]),'Unknown link: '+href);links++}
  }
  for(const [,src] of markup.matchAll(/src="(\/[^"?]+)"/g)){assert(fs.existsSync('public'+src),'Missing asset '+src);assets++}
  if(route==='/contact'){
   assert.match(markup,/Send Message/)
   assert.doesNotMatch(markup,/Prepare Enquiry|Open Email Draft|prepared-enquiry/)
   assert.match(markup,/mailto:deravinglobal@gmail\.com/)
   for(const field of ['name','email','phone','service','message','consent'])assert(markup.includes(`name="${field}"`),'Missing field '+field)
   assert.match(markup,/agree to my details being used to respond/)
   assert.doesNotMatch(markup,/Use another email app/)
   assert.match(markup,/Your email application will open with your enquiry ready to send\./)
   assert.doesNotMatch(markup,/FormSubmit|formsubmit\.co|Your enquiry has been sent/)
   assert.match(markup,/Deravin Global Limited is registered in the United Kingdom and serves clients globally/)
  }
  if(route.includes('digital-freedom')){
   assert.equal((markup.match(/<details(?:\s|>)/g)||[]).length,5)
   assert.doesNotMatch(markup,/Week 1|Week 2|Week 3|Week 4|29 other people|20–30 seats|free until you do/)
   for(const [title,description] of deliverableDetails){assert(markup.includes(title),'Missing deliverable '+title);assert(markup.includes(description),'Missing description for '+title)}
   assert.match(markup,/not guaranteed/)
   assert.match(markup,/didn’t stick/)
   assert.match(markup,/From \$3,000/)
   assert.match(markup,/\$1,000/)
   assert.doesNotMatch(markup,/£/)
   assert.match(markup,/Full replay library/)
   assert.match(markup,/A coach. A community./)
  }
  count++
 }
 for(const country of ['United Kingdom','United States','Nigeria','Ghana','Germany','Benin Republic','Bangladesh','Kenya','Canada'])assert(rendered['/success-stories'].includes(country),'Missing country '+country)
 for(const claim of ['December 2024','under a year','3,000–4,000','paying LinkedIn clients','She has been invited to various speaking engagements and professional collaborations across different platforms, organisations and communities, sharing her knowledge and experience with diverse audiences.','complete beginners'])assert(rendered['/success-stories'].includes(claim),'Missing source outcome '+claim)
 assert.match(rendered['/'],/src="\/images\/deravin-collaboration-refined.webp"/)
 assert.match(rendered['/'],/fetchPriority="high"/)
 for(const value of ['600+','10','11,600','400 → 9,000+'])assert(rendered['/'].includes(`class="sr-only">${value}`),'Missing accessible final value '+value)
 assert.match(rendered['/about'],/Glory \(Eseme\) Obinwokoye, known as Lady Gyee/)
 assert.match(rendered['/about'],/Meet Our Founder/)
 assert.match(rendered['/about'],/Founder &amp; Coach · Lady Gyee/)
 assert.match(rendered['/about'],/10 countries reached/)
 assert.match(rendered['/'],/Glory \(Eseme\) Obinwokoye, known as Lady Gyee/)
 assert.match(rendered['/'],/600\+ individuals across 10 countries/)
 for(const storyLine of ['My Journey and Why I Started Coaching','Teaching has always brought me deep joy. It has naturally been my calling.','When I returned to LinkedIn after taking a break, I felt completely lost.','I began reaching out privately, encouraging others to learn alongside me.','LinkedIn for ActiveMinds was born.','From that humble beginning came the foundation of ','<strong>Deravin Global Limited.</strong>'])assert(rendered['/about'].includes(storyLine),'Missing founder story: '+storyLine)
 assert.doesNotMatch(rendered['/about'],/300\+|more than 300|seven countries|Seven countries reached/)
 assert.match(rendered['/'],/Meet Our Founder/)
 assert.match(rendered['/'],/href="https:\/\/calendly\.com\/deravinglobal\/30min" target="_blank" rel="noopener noreferrer">Book a Call with Lady Gyee/)
 if(!bookCallUrl)for(const markup of Object.values(rendered))assert.doesNotMatch(markup,/Book a Call/,'Unconfigured booking buttons must stay hidden')
 else{
  for(const route of ['/','/about','/services','/programs','/programs/digital-freedom-accelerator']){
   const callLinks=rendered[route].match(/<a class="button secondary[^"]*" href="[^"]+" target="_blank" rel="noopener noreferrer">Book a Call/g)||[]
   assert(callLinks.length>0,'Configured booking CTA missing from '+route)
   assert(callLinks.every(link=>link.includes(`href="${bookCallUrl}"`)),'Configured booking link must open in a new tab')
  }
 }
 const bookTitle=bookDetails.title||'Visible, Positioned, Paid'
 const bookDescription=bookDetails.description||'How Skilled Professionals Are Getting Visible, Positioned, and Paid on LinkedIn Starting From Where You Are Right Now'
 for(const route of ['/','/success-stories']){
  assert.match(rendered[route],new RegExp(bookTitle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')))
  assert.match(rendered[route],new RegExp(bookDescription.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')))
  assert.match(rendered[route],/Get her book/)
 }
 if(bookDetails.cover)assert.match(rendered['/'],new RegExp(`src="${bookDetails.cover.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}"`))
 else assert.match(rendered['/'],/class="book-cover-art"/)
 const bookCta=rendered['/'].match(/<a class="button" href="([^"]+)" target="_blank" rel="noopener noreferrer">Get her book/)
 assert(bookCta,'Book CTA should open a prefilled email')
 const bookEmail=new URL(bookCta[1].replace(/&amp;/g,'&'))
 assert.equal(bookEmail.origin,'https://mail.google.com')
 assert.equal(bookEmail.searchParams.get('to'),contactEmail)
 assert.equal(bookEmail.searchParams.get('su'),'Book Waitlist Enquiry: Visible, Positioned, Paid')
 assert.equal(bookEmail.searchParams.get('body'),`Hello Lady Gyee,

I am interested in your book, Visible, Positioned, Paid. Please add me to the waitlist and let me know when it will be available and how I can purchase a copy.

Thank you,
[Your Name]`)
 assert.match(rendered['/'],/aria-roledescription="carousel"/)
 for(const route of ['/','/success-stories']){
  assert.equal((rendered[route].match(/aria-roledescription="slide"/g)||[]).length,8)
  const testimonialImages=[...rendered[route].matchAll(/href="\/testimonials\/([^"]+)"/g)].map(([,image])=>image)
  assert.deepEqual(testimonialImages.slice(-5),[
   'testimonial-opeyemitoke-twia.jpeg',
   'testimonial-community-commitment.jpg',
   'testimonial-community-reflection.jpg',
   'testimonial-monica-achong.jpeg',
   'testimonial-44k-impressions.jpeg',
  ],`Unexpected testimonial slide order on ${route}`)
 }
 assert.doesNotMatch(rendered['/'],/Normy LinkedIn Paid/)
 assert.match(rendered['/'],/Ani Inwan/)
 assert.match(rendered['/'],/testimonial-community-commitment\.jpg/)
 assert.match(rendered['/'],/Opeyemitoke TWIA/)
 assert.match(rendered['/'],/testimonial-opeyemitoke-twia\.jpeg/)
 const css=fs.readFileSync('src/experience.css','utf8')
 assert.match(css,/prefers-reduced-motion:reduce/)
 assert.match(css,/min-width:961px/)
 assert.match(css,/scroll-snap-type:x mandatory/)
 for(const file of fs.readdirSync('dist/assets').filter(file=>file.endsWith('.js'))){const code=fs.readFileSync('dist/assets/'+file,'utf8');assert.doesNotMatch(code,/SUGGESTION|suggestedTotal|publicationStatus|proposed delivery sequence|Week 1|£497|£197|1,603|29 other people/,'Internal content leaked into public JS')}
 for(const path of Object.keys(pageMetadata)){
  const file=path==='/'?'dist/index.html':`dist${path}/index.html`
  const html=fs.readFileSync(file,'utf8');assert(html.includes('<title>'+pageMetadata[path].title.replaceAll('&','&amp;')+'</title>'),'Wrong static title '+path)
  assert.match(html,/Deravin Global Limited/)
  assert.doesNotMatch(html,/Deravin Global Ltd\.|Glory Obinwokoye|LadyGyee|300\+|more than 300|Seven countries reached|LinkedIn visibility she developed/)
  assert.match(html,/<div id="root" data-rendered-path="[^"]*"><(?:link|header|a)/,'Pre-rendered content absent')
 }
 assert(!fs.existsSync('dist/drafts'),'Private drafts copied into distribution')
 console.log(`PASS: ${count} routes rendered; ${links} internal links checked; ${assets} asset references checked; contact fields, FAQ markup, draft exclusions and page headings verified.`)
}finally{await server.close()}
