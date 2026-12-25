import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validateEnquiry,buildEmailLinks,buildEnquiryLinks} from '../src/lib/enquiries.js'
const form={name:'Test Visitor',email:'visitor@example.test',phone:'',service:'General enquiry',message:'A local test enquiry.',consent:true}
test('required fields, consent and field lengths remain validated',()=>{
 assert.deepEqual(validateEnquiry(form),{})
 assert.deepEqual(Object.keys(validateEnquiry({...form,name:' ',email:'invalid',service:' ',message:' ',consent:false})),['name','email','service','message','consent'])
 assert.deepEqual(Object.keys(validateEnquiry({...form,name:'x'.repeat(151),email:'x'.repeat(255),message:'x'.repeat(5001),phone:'x'.repeat(51)})),['name','email','message','phone'])
 assert.deepEqual(validateEnquiry({...form,email:' visitor@example.test '}),{})
})
test('Gmail and mailto encode the same complete draft without changing reserved or Unicode characters',()=>{
 const details={...form,name:'Zo\u00eb & Co. + #1',email:'test+enquiry@example.test',phone:'+234 123 456',service:'Coaching & support?',message:'First line: 50% + more & less?\nSecond line: #tag / = \u{1f680}\n\r\nBcc: text in the body only'}
 const links=buildEnquiryLinks(details)
 const gmail=new URL(links.gmail),mailto=new URL(links.mailto)
 assert.equal(gmail.origin,'https://mail.google.com')
 assert.equal(gmail.searchParams.get('view'),'cm')
 assert.equal(gmail.searchParams.get('fs'),'1')
 assert.equal(gmail.searchParams.get('to'),'deravinglobal@gmail.com')
 assert.equal(mailto.pathname,'deravinglobal@gmail.com')
 assert.equal(gmail.searchParams.get('su'),'New Website Enquiry')
 assert.equal(mailto.searchParams.get('subject'),'New Website Enquiry')
 const body=gmail.searchParams.get('body')
 assert.equal(mailto.searchParams.get('body'),body)
 assert.equal(body,[`Full name: ${details.name}`,`Email address: ${details.email}`,`Phone number: ${details.phone}`,`Service or programme of interest: ${details.service}`,'','Message:',details.message,'','Consent to use these details to respond: Yes'].join('\r\n'))
 assert(!gmail.searchParams.has('bcc'));assert(!mailto.searchParams.has('bcc'))
 assert.equal([...mailto.searchParams.keys()].join(','),'subject,body')
 assert(links.mailto.includes('%0D%0A'));assert(links.gmail.includes('%26'))
})
test('optional phone is explicit and the maximum message is not truncated',()=>{
 const links=buildEnquiryLinks({...form,message:'x'.repeat(5000)})
 const body=new URL(links.gmail).searchParams.get('body')
 assert(body.includes('Phone number: Not provided'))
 assert(body.includes('x'.repeat(5000)))
 assert.equal(new URL(links.mailto).searchParams.get('body'),body)
})
test('book mail CTA prepares a prefilled Gmail draft',()=>{
 const body=`Hello Lady Gee,

I am interested in your book, Visible, Positioned, Paid. Please add me to the waitlist and let me know when it will be available and how I can purchase a copy.

Thank you,
[Your Name]`
 const links=buildEmailLinks('Book Waitlist Enquiry: Visible, Positioned, Paid',body)
 const gmail=new URL(links.gmail),mailto=new URL(links.mailto)
 assert.equal(gmail.origin,'https://mail.google.com')
 assert.equal(gmail.searchParams.get('to'),'deravinglobal@gmail.com')
 assert.equal(gmail.searchParams.get('su'),'Book Waitlist Enquiry: Visible, Positioned, Paid')
 assert.equal(gmail.searchParams.get('body'),body)
 assert.equal(mailto.pathname,'deravinglobal@gmail.com')
 assert.equal(mailto.searchParams.get('subject'),gmail.searchParams.get('su'))
 assert.equal(mailto.searchParams.get('body'),gmail.searchParams.get('body'))
})
