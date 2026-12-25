export function validateEnquiry(form) {
 const errors={}
 if(!form.name.trim())errors.name='Enter your full name.'
 else if(form.name.length>150)errors.name='Keep your name under 150 characters.'
 if(!/^\S+@\S+\.\S+$/.test(form.email.trim())||form.email.length>254)errors.email='Enter a valid email address.'
 if(!form.service.trim())errors.service='Choose a service or programme.'
 if(!form.message.trim())errors.message='Tell us a little about your goals.'
 else if(form.message.length>5000)errors.message='Keep your message under 5,000 characters.'
 if(form.phone.length>50)errors.phone='Keep your phone number under 50 characters.'
 if(!form.consent)errors.consent='Please confirm permission to use these details.'
 return errors
}

// These links prepare drafts only. The visitor must send the email themselves.
export function buildEmailLinks(subject,body,recipient='deravinglobal@gmail.com') {
 const encodedSubject=encodeURIComponent(subject),encodedBody=encodeURIComponent(body)
 return {
  gmail:`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodedSubject}&body=${encodedBody}`,
  mailto:`mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`
 }
}
export function buildEnquiryLinks(form,recipient='deravinglobal@gmail.com') {
 const body=[
  `Full name: ${form.name.trim()}`,
  `Email address: ${form.email.trim()}`,
  `Phone number: ${form.phone.trim()||'Not provided'}`,
  `Service or programme of interest: ${form.service.trim()}`,
  '',
  'Message:',
  form.message.trim(),
  '',
  `Consent to use these details to respond: ${form.consent?'Yes':'No'}`
 ].join('\r\n')
 return buildEmailLinks('New Website Enquiry',body,recipient)
}
