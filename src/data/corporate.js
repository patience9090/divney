export const brandName = 'DVG Global'
export const companyName = 'Deravin Global Limited'
export const founderFullName = 'Glory (Eseme) Obinwokoye'
export const founderFollowerCount = 11600
export const founderFollowerLabel = founderFollowerCount.toLocaleString('en-GB')

export const acceleratorPath = '/programs/digital-freedom-accelerator'
export const linkedIn = 'https://www.linkedin.com/in/glory-obinwokoye-%F0%9F%A6%84-45154418a/'
export const consulting = 'https://www.gyeeconsulting.com'
export const contactEmail = 'Deravinglobal@gmail.com'
const formSubmitRecipient = (import.meta.env.VITE_FORMSUBMIT_TOKEN || '').trim() || contactEmail
export const enquiryEndpoint = `https://formsubmit.co/ajax/${formSubmitRecipient}`
const httpsUrl = value => {
 const candidate=(value||'').trim()
 try{return new URL(candidate).protocol==='https:'?candidate:''}catch{return ''}
}
const imageSource = value => {
 const candidate=(value||'').trim()
 return candidate.startsWith('/')&&!candidate.startsWith('//')?candidate:httpsUrl(candidate)
}
export const bookDetails = {
 cover:imageSource(import.meta.env.VITE_BOOK_COVER_IMAGE),
 title:(import.meta.env.VITE_BOOK_TITLE||'').trim(),
 description:(import.meta.env.VITE_BOOK_DESCRIPTION||'').trim(),
 purchaseUrl:httpsUrl(import.meta.env.VITE_BOOK_PURCHASE_URL)
}
export const bookDetailsReady = Object.values(bookDetails).every(Boolean)
export const bookCallUrl = httpsUrl(import.meta.env.VITE_BOOK_CALL_URL)
export const nav = [['Home','/'],['About Us','/about'],['Our Services','/services'],['Programmes','/programs'],['Success Stories','/success-stories'],['Contact Us','/contact']]
export const expertise = [
 {title:'Organic LinkedIn Growth & Algorithm Strategy',text:`Build a profile that communicates your value, understand organic visibility and develop a focused content strategy. Lady Gee brings experience growing from 60 to ${founderFollowerLabel} organic LinkedIn followers and supporting students’ own growth.`,tag:'BE SEEN',items:['LinkedIn profile positioning','Organic growth & algorithm strategy','Content strategy & sustainable visibility']},
 {title:'Personal Brand Positioning & Confidence',text:'Find your voice, define what you stand for and build the confidence to show up. A clear starting point, even if you are a complete beginner.',tag:'BE KNOWN',items:['Personal brand clarity','Professional positioning','Confidence coaching']},
 {title:'Lead Generation & Client Conversion',text:'Turn visibility into meaningful conversations. Learn to connect with the right people and nurture interest into potential business opportunities.',tag:'CREATE OPPORTUNITY',items:['Lead generation strategy','Relationship building','Client conversion guidance']}
]
export const programs = [
 {name:'30-Day Digital Freedom Accelerator',label:'LEARN TOGETHER',price:'Enquire for investment',text:'For professionals who want a structured starting point, live group coaching and a community to grow alongside.',items:['30 days of live coaching','Practical implementation','Weekly reviews & community accountability'],to:acceleratorPath},
 {name:'Done-With-You Coaching',label:'BUILD WITH GUIDANCE',price:'£1,000',text:'For professionals ready for personalised guidance and direct accountability as they put their strategy into practice.',items:['Weekly one-to-one coaching','Personal profile audits','Personalised guidance & accountability'],to:'/contact?service=Done-With-You%20Coaching'},
 {name:'Done-For-You Services',label:'LET US IMPLEMENT',price:'From £3,000',text:'For professionals who want the company to implement their LinkedIn presence and personal brand strategy.',items:['LinkedIn profile optimisation','Personal brand & content strategy','Lead-generation system implementation'],to:'/contact?service=Done-For-You%20Services'}
]
export const metrics = [['600+','Individuals coached'],['10','Countries reached'],[founderFollowerLabel,'Founder’s organic LinkedIn followers'],['400 → 9,000+','Student LinkedIn follower growth']]
export const deliverables = ['30 days of live coaching','LinkedIn profile transformation','Content calendar','AI prompt vault','DM scripts','Lead generation framework','Accountability community','Weekly implementation reviews','Personalised roadmap','Full replay access','Graduation certificate','Priority Academy waitlist access']
export const faqs = [
 ["Is this another course I’ll buy and never finish?", "This is live and coach-led, with weekly implementation reviews built in so that what you learn moves into practice. Participation and implementation remain an important part of your progress."],
 ["I already have a full-time job — do I have time for this?", "This was built for exactly that reality: thirty focused days designed around professionals working full-time. Ask about confirmed session times and the commitment involved so you can judge the fit with your schedule."],
 ["What if I fall behind or miss a session?", "You get full replay access, so missing a live session does not lock you out of the work. Return to the sessions and keep putting your learning into practice."],
 ["I’ve tried building an online presence before and it didn’t stick. Why would this be different?", "This time, you’re not doing it alone with a stack of information. You have a coach, a community and weekly accountability to support consistent action."],
 ["How is this different from Done-With-You or Done-For-You?", "The Accelerator is the live, group-coached sprint. Done-With-You offers weekly one-to-one coaching, personal profile audits and direct accountability. Done-For-You means the company implements your LinkedIn profile, personal brand, content strategy and lead-generation system for you."]
]
