export function validateEnquiry(form) {
 const errors={}
 if(!form.name.trim())errors.name='Enter your full name.'
 else if(form.name.length>150)errors.name='Keep your name under 150 characters.'
 if(!/^\S+@\S+\.\S+$/.test(form.email.trim())||form.email.length>254)errors.email='Enter a valid email address.'
 if(!form.service)errors.service='Choose a service or programme.'
 if(!form.message.trim())errors.message='Tell us a little about your goals.'
 else if(form.message.length>5000)errors.message='Keep your message under 5,000 characters.'
 if(form.phone.length>50)errors.phone='Keep your phone number under 50 characters.'
 if(!form.consent)errors.consent='Please confirm permission to use these details.'
 return errors
}

// FormSubmit confirms AJAX submissions with a JSON success flag.
export async function deliverEnquiry(endpoint,payload,{fetcher=fetch,timeoutMs=15000}={}) {
 if(!endpoint)throw new Error('No receiving service configured.')
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),timeoutMs)
 try{
  const response=await fetcher(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:controller.signal})
  if(!response.ok)throw new Error(`FormSubmit rejected the enquiry (HTTP ${response.status}).`)
  let result
  try{result=await response.json()}catch{throw new Error('FormSubmit returned an invalid response.')}
  if(result?.success!==true&&result?.success!=='true'){
   const message=typeof result?.message==='string'?result.message:'FormSubmit did not confirm receipt.'
   throw new Error(message)
  }
  return result
 }finally{clearTimeout(timer)}
}
