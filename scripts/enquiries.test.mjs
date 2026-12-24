import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validateEnquiry,deliverEnquiry} from '../src/lib/enquiries.js'
const form={name:'Test Visitor',email:'visitor@example.test',phone:'',service:'General enquiry',message:'A local test enquiry.',consent:true,_honey:''}
test('valid enquiry passes; whitespace and required fields are rejected',()=>{
 assert.deepEqual(validateEnquiry(form),{})
 const errors=validateEnquiry({...form,name:' ',email:'invalid',service:'',message:' ',consent:false})
 assert.deepEqual(Object.keys(errors),['name','email','service','message','consent'])
 assert.deepEqual(validateEnquiry({...form,email:' visitor@example.test '}),{})
})
test('overlong user input is rejected',()=>{
 const errors=validateEnquiry({...form,name:'x'.repeat(151),message:'x'.repeat(5001),phone:'x'.repeat(51)})
 assert.deepEqual(Object.keys(errors),['name','message','phone'])
})
test('FormSubmit AJAX accepts only its explicit success response and sends all enquiry fields',async()=>{
 let request
 const payload={name:form.name,email:form.email,phone:'Not provided',service:form.service,message:form.message,consent:'Yes',_subject:'New website enquiry: General enquiry',_replyto:form.email,_honey:''}
 const result=await deliverEnquiry('https://formsubmit.co/ajax/recipient-token',payload,{fetcher:async(url,options)=>{request={url,...options};return new Response(JSON.stringify({success:'true',message:'The form was submitted successfully.'}),{status:200})}})
 assert.equal(result.success,'true')
 assert.equal(request.url,'https://formsubmit.co/ajax/recipient-token')
 assert.equal(request.method,'POST')
 assert.equal(request.headers['Content-Type'],'application/json')
 assert.equal(request.headers.Accept,'application/json')
 assert.deepEqual(JSON.parse(request.body),payload)
 for(const response of [new Response('{}',{status:200}),new Response('{"success":false}',{status:200}),new Response('{"success":"false","message":"Rejected"}',{status:200}),new Response('{"received":true}',{status:200}),new Response('{"success":"true"}',{status:500}),new Response('invalid JSON',{status:200})])await assert.rejects(deliverEnquiry('https://formsubmit.co/ajax/recipient-token',payload,{fetcher:async()=>response}))
})
test('missing configuration and network failures never produce receipt',async()=>{
 await assert.rejects(deliverEnquiry('',form))
 await assert.rejects(deliverEnquiry('https://example.test/local-mock',form,{fetcher:async()=>{throw new Error('offline')}}))
})
test('a stalled request is aborted',async()=>{
 await assert.rejects(deliverEnquiry('https://formsubmit.co/ajax/recipient-token',form,{timeoutMs:5,fetcher:(_url,{signal})=>new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(new Error('aborted'))))}),/aborted/)
})
