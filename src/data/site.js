import { brandName, companyName, founderFullName, founderKnownAs } from './corporate'
export const productionUrl = 'https://divney.vercel.app'
export const description = `${companyName} is registered in the United Kingdom. We help professionals build personal brands, grow LinkedIn visibility and develop digital income opportunities through coaching and strategic solutions.`
const pages = [
 ['/', 'Build Your Digital Presence', description],
 ['/about', 'About Us', `Meet ${founderFullName}, known as ${founderKnownAs}, and learn about ${brandName}'s practical approach to digital growth.`],
 ['/services', 'Our Services', 'Explore organic LinkedIn growth, personal brand positioning and lead generation services for professionals.'],
 ['/programs', 'Programmes & Coaching', `Choose live group coaching, Done-With-You coaching or Done-For-You implementation with ${brandName}.`],
 ['/programs/digital-freedom-accelerator', '30-Day Digital Freedom Accelerator', 'Build your LinkedIn presence through 30 days of live coaching, practical implementation, weekly reviews and community accountability.'],
 ['/success-stories', 'Success Stories', 'Explore genuine community feedback and client-provided achievements from our founder’s coaching and training experience.'],
 ['/credentials', 'Professional Learning', `Explore the professional learning and experience behind ${brandName}.`],
 ['/contact', 'Contact Us', `Enquire about ${brandName} coaching, programmes and digital business services.`],
 ['/privacy', 'Privacy Policy', `Learn how enquiry information is handled on the ${brandName} website.`],
 ['/terms', 'Terms & Conditions', `Read the terms for using the ${brandName} website.`]
]
export const pageMetadata = Object.fromEntries(pages.map(([path,title,description])=>[path,{title:`${title} | ${brandName}`,description}]))
