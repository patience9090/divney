import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, ArrowLeft, Menu, X, Check, BadgeCheck, ChevronDown } from 'lucide-react'
import { brandName, companyName, founderFullName, founderKnownAs, founderFollowerLabel, nav, expertise, programs, metrics, faqs, linkedIn, consulting, contactEmail, acceleratorPath, bookCallUrl, bookDetails } from './data/corporate'
import { testimonials } from './data/testimonials'
import { certificates } from './data/certificates'
import { productionUrl, pageMetadata } from './data/site'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, useReducedMotion } from 'framer-motion'
import { BookCallButton, Button, Eyebrow, Logo } from './components/UI'
import { MotionPanel } from './components/MotionPanel'
import { validateEnquiry, buildEmailLinks, buildEnquiryLinks } from './lib/enquiries'
import { CountUp, TestimonialCarousel, AnimatedFAQ, usePageReveals } from './components/Experience'
import { WhyDeravin, Outcomes, ServiceComparison, Deliverables, AcceleratorClosing } from './components/OfferSections'

function Header(){
 const [open,setOpen]=useState(false)
 const [dropdown,setDropdown]=useState(false)
 const [scrolled,setScrolled]=useState(false)
 const location=useLocation()
 const toggle=useRef(null)
 const dropToggle=useRef(null)
 const dropRef=useRef(null)
 const reduce=useReducedMotion()
 useEffect(()=>{
  setOpen(false);setDropdown(false)
  const target=location.hash?document.getElementById(location.hash.slice(1)):null
  const frame=requestAnimationFrame(()=>{if(target)target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else window.scrollTo({top:0,behavior:'instant'})})
  return()=>cancelAnimationFrame(frame)
 },[location])
 useEffect(()=>{
  const close=e=>{if(e.key==='Escape'){if(open){setOpen(false);toggle.current?.focus()}else if(dropdown){setDropdown(false);dropToggle.current?.focus()}}}
  const outside=e=>{if(!dropRef.current?.contains(e.target))setDropdown(false)}
  window.addEventListener('keydown',close);window.addEventListener('pointerdown',outside)
  return()=>{window.removeEventListener('keydown',close);window.removeEventListener('pointerdown',outside)}
 },[open,dropdown])
 useEffect(()=>{const update=()=>setScrolled(window.scrollY>24);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[])
 const transition={duration:reduce?0:.34,ease:[.22,1,.36,1]}
 return <header className={`header ${location.pathname==='/'?'home-header':''} ${scrolled?'scrolled':''} ${open?'menu-open':''}`}>
  <div className="shell header-inner"><Logo/>
   <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label,to])=>to==='/programs'?<div className="nav-programs" key={to} ref={dropRef} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setDropdown(false)}}><NavLink to={to}>{label}</NavLink><button ref={dropToggle} type="button" className="dropdown-toggle" aria-label="Show programmes" aria-expanded={dropdown} aria-controls="programs-dropdown" onClick={()=>setDropdown(v=>!v)}><ChevronDown size={13}/></button><AnimatePresence>{dropdown&&<MotionPanel id="programs-dropdown" className="programs-dropdown" initial={{opacity:0,y:reduce?0:-6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduce?0:-4}} transition={transition}>{programs.map(program=><Link key={program.name} to={program.to}>{program.name}<ArrowUpRight size={15}/></Link>)}</MotionPanel>}</AnimatePresence></div>:<NavLink key={to} to={to} end={to==='/'}>{label}</NavLink>)}</nav>
   <div className="header-cta"><BookCallButton className="book-call-nav"/><Button>Work With Us</Button></div><button ref={toggle} type="button" className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
  </div>
  <AnimatePresence>{open&&<MotionPanel as="nav" id="mobile-nav" key="mobile-menu" className="mobile-nav" aria-label="Mobile navigation" initial={{height:reduce?'auto':0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:reduce?'auto':0,opacity:0}} transition={transition}>{nav.map(([label,to])=><NavLink key={to} to={to} end={to==='/'}>{label}</NavLink>)}<div className="mobile-program-links">{programs.map(program=><Link key={program.name} to={program.to}>{program.name}<ArrowUpRight size={14}/></Link>)}</div><BookCallButton/><Button>Work With Us</Button></MotionPanel>}</AnimatePresence>
 </header>
}
function AmbassadorShowcase(){const [open,setOpen]=useState(false);useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape')setOpen(false)};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key)},[open]);return <><section className="ambassador-showcase"><div className="achievement-card"><button className="achievement-image-button" type="button" onClick={()=>setOpen(true)} aria-label="View full-size Community Ambassador flyer"><img src="/community-ambassador.jpg" alt="M.A.O Digital Solution Community Ambassador flyer" loading="lazy" decoding="async"/></button><p>Community Ambassador</p></div></section>{open&&<div className="certificate-modal" role="presentation" onClick={()=>setOpen(false)}><div className="certificate-dialog achievement-lightbox" role="dialog" aria-modal="true" aria-label="Community Ambassador flyer" onClick={e=>e.stopPropagation()}><button className="certificate-close" type="button" onClick={()=>setOpen(false)} aria-label="Close flyer">×</button><img src="/community-ambassador.jpg" alt="Full-size M.A.O Digital Solution Community Ambassador flyer"/></div></div>}</>}
function Footer(){return <footer><div className="shell footer-grid"><div><Logo/><p>Build your presence.<br/>Create your next opportunity.<br/>{companyName} is registered in the United Kingdom.</p><a href={linkedIn} target="_blank" rel="noreferrer" className="social"><BadgeCheck size={18}/> Connect with our founder <ArrowUpRight size={14}/></a>{contactEmail&&<a href={`mailto:${contactEmail}`}>{contactEmail}</a>}</div><div><h3>Explore</h3>{nav.slice(0,6).map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div><div><h3>Work with us</h3>{programs.map(p=><Link key={p.name} to={p.to}>{p.name}</Link>)}<a href={consulting} target="_blank" rel="noreferrer">Gyee Consulting ↗</a></div><div><h3>A more intentional future.</h3><p>Practical coaching and strategic solutions for professionals ready to move forward.</p><Link className="text-link" to="/contact">Let’s start a conversation <ArrowUpRight size={16}/></Link></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} {companyName}.</span><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div><span>Clarity. Visibility. Opportunity.</span></div></footer>}
function Impact(){return <section className="impact shell"><div className="impact-heading"><Eyebrow>Experience that makes a difference</Eyebrow><p>Built on our founder’s coaching and training experience.</p></div><div className="metric-grid">{metrics.map(([n,l])=><CountUp key={l} value={n} label={l}/>)}</div><p className="fine">Client-provided achievements from Glory’s wider work, including experience before company registration. Individual results vary.</p></section>}
function ServicesBlock({full=false}){return <section className="section shell" id="expertise"><div className="section-heading"><div><Eyebrow>Our core expertise</Eyebrow><h2>Visibility with purpose.<br/><span>Growth with direction.</span></h2></div><div><p>The right strategy connects who you are with the opportunities you want to create.</p>{!full&&<Link className="text-link" to="/services">Explore our services <ArrowUpRight size={17}/></Link>}</div></div><div className="expertise-grid">{expertise.map((s,i)=><article key={s.title}><div className="card-top"><span>0{i+1}</span><ArrowUpRight size={22}/></div><span className="mini-label">{s.tag}</span><h3>{s.title}</h3><p>{s.text}</p>{full&&<ul>{s.items.map(x=><li key={x}>{x}</li>)}</ul>}<Link className="text-link" to={`/contact?service=${encodeURIComponent(s.title)}`}>Let’s talk strategy <ArrowRight size={16}/></Link></article>)}</div>{bookCallUrl&&<div className="actions service-book-call"><BookCallButton/></div>}</section>}
function ProgramCards(){return <div className="program-grid">{programs.map((p,i)=><article key={p.name} className={i===0?'featured-card':''}><span className="mini-label">0{i+1} / {p.label}</span><h3>{p.name}</h3><p>{p.text}</p><ul>{p.items.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul><div className="price">{p.price}</div><Button to={p.to} secondary={i!==0}>{i===0?'Explore the Accelerator':'Enquire about this service'}</Button></article>)}</div>}
function ProgramsBlock(){return <section className="section shell"><div className="section-heading"><div><Eyebrow>Ways to work with us</Eyebrow><h2>Your ambition.<br/><span>The right kind of support.</span></h2></div><p>Learn together, build with a coach or let us put your strategy into action.</p></div><ProgramCards/></section>}
function Founder(){return <section className="founder section shell" id="founder">
 <div className="founder-image"><img src="/about-glory-seated.jpg" alt={`${founderFullName}, founder and coach at ${brandName}.`} width="1536" height="2048" loading="lazy"/><span>THE PERSON BEHIND THE PURPOSE</span></div>
 <div className="founder-intro"><Eyebrow>Founder-led. People-focused.</Eyebrow><h2>Meet Our Founder</h2><p>{founderFullName}, known as {founderKnownAs}, founded {brandName} to help professionals build the confidence, visibility and skills to create new opportunities. {companyName} is registered in the United Kingdom.</p><p>Having grown her own LinkedIn presence from 60 to {founderFollowerLabel} organic LinkedIn followers, she brings practical experience in personal branding, LinkedIn strategy, lead generation and client conversion.</p><p>Her coaching has supported 600+ individuals across 10 countries, including complete beginners finding their voice online.</p><div className="founder-signature"><strong>{founderFullName}</strong><span>Founder & Coach · {founderKnownAs}</span></div><div className="actions founder-actions"><Link className="text-link" to="/about#founder-journey">Read her journey <ArrowUpRight size={17}/></Link>{bookCallUrl&&<BookCallButton/>}</div></div>
 <div className="founder-journey" id="founder-journey" aria-labelledby="founder-journey-title"><h3 id="founder-journey-title">My Journey and Why I Started Coaching</h3><div className="founder-journey-copy"><p>Teaching has always brought me deep joy. It has naturally been my calling.</p><p>When I returned to LinkedIn after taking a break, I felt completely lost. I watched people I had started alongside move far ahead while I struggled to find my footing. I honestly didn't know where to begin.</p><p>Determined to find my way, I started learning, attending training programmes and upskilling myself. Having experienced what it feels like to be stuck, I understood how easily someone could give up on the platform, despite the incredible opportunities it holds.</p><p>I began reaching out privately, encouraging others to learn alongside me. In those early days, I trained people completely free of charge, with no expectations.</p><p>I have never regretted that decision. As I poured into others, I was also learning, evolving and growing.</p><p>And that was how LinkedIn for ActiveMinds was born.</p><p className="founder-journey-transition">From that humble beginning came the foundation of <strong>Deravin Global Limited.</strong></p></div></div>
 </section>}
// Only approved leadership details belong here. Add the co-founder when supplied.
const leadership = [{name:founderFullName,role:`Founder & Coach · ${founderKnownAs}`,photo:'/about-glory-seated.jpg',bio:`${founderFullName}, known as ${founderKnownAs}, leads ${brandName} (${companyName}), a company registered in the United Kingdom, with practical experience in personal branding, LinkedIn strategy, lead generation and client conversion. Her coaching has supported 600+ individuals across 10 countries.`,linkedin:linkedIn}]
function Leadership(){return <section className="section shell leadership" id="leadership" aria-labelledby="leadership-title"><Eyebrow>The people behind the purpose</Eyebrow><h2 id="leadership-title">Meet Our Founder</h2><div className="leadership-grid">{leadership.map(person=><article className="leadership-profile" key={person.name}><img src={person.photo} width="1536" height="2048" alt={person.name} loading="lazy" decoding="async"/><div><p className="leadership-role">{person.role}</p><h3>{person.name}</h3><p>{person.bio}</p><div className="actions"><a className="text-link" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`Connect with ${person.name} on LinkedIn`}>Connect on LinkedIn <ArrowUpRight size={17}/></a><Link className="text-link" to="/about#founder-journey">Read her journey <ArrowUpRight size={17}/></Link></div></div></article>)}</div></section>}
function Evidence(){return <TestimonialCarousel items={testimonials}/>}
function StoriesBlock(){return <section className="section stories"><div className="shell"><div className="section-heading"><div><Eyebrow>Real people. Meaningful progress.</Eyebrow><h2>Progress speaks<br/><span>for itself.</span></h2></div><Link className="text-link" to="/success-stories">Explore success stories <ArrowUpRight size={17}/></Link></div><Evidence/></div></section>}
function FinalCTA(){return <section className="closing"><div className="shell"><Eyebrow>Your next chapter starts here</Eyebrow><h2>You have the potential.<br/>Let’s build the <em>possibilities.</em></h2><p>A clearer brand. A stronger presence. A practical path forward.</p><div className="actions"><Button>Work With Us</Button><Button to="/programs" secondary>Explore Our Programmes</Button>{bookCallUrl&&<BookCallButton/>}</div></div></section>}
function BookShowcase(){const title=bookDetails.title||'Visible, Positioned, Paid';const subtitle=bookDetails.description||'How Skilled Professionals Are Getting Visible, Positioned, and Paid on LinkedIn Starting From Where You Are Right Now';const bookEmailLinks=buildEmailLinks('Book Waitlist Enquiry: Visible, Positioned, Paid',`Hello ${founderKnownAs},

I am interested in your book, Visible, Positioned, Paid. Please add me to the waitlist and let me know when it will be available and how I can purchase a copy.

Thank you,
[Your Name]`,contactEmail);return <section className="section shell book-showcase" aria-labelledby="book-title"><div className="book-showcase-cover">{bookDetails.cover?<img src={bookDetails.cover} alt={`${title} book cover by ${founderFullName}`} loading="lazy" decoding="async"/>:<div className="book-cover-art" role="img" aria-label={`${title}: ${subtitle}`}><h3>{title}</h3><p>{subtitle}</p></div>}</div><div className="book-showcase-copy"><Eyebrow>Written by {founderFullName}</Eyebrow><h2 id="book-title">{title}</h2><p>{subtitle}</p><a className="button" href={bookEmailLinks.gmail} target="_blank" rel="noopener noreferrer">Get her book<ArrowUpRight size={17}/></a></div></section>}
function Home(){return <><section className="hero corporate-hero" aria-labelledby="hero-title"><img className="corporate-hero-image" src="/images/deravin-collaboration-refined.webp" width="1840" height="855" alt="" fetchPriority="high" decoding="async"/><div className="corporate-hero-shade"/><div className="shell corporate-hero-inner"><div className="hero-copy"><Eyebrow>WELCOME TO {brandName.toUpperCase()}</Eyebrow><h1 id="hero-title"><span className="hero-line">Build Your Digital Presence.</span><span className="hero-line">Unlock New Opportunities.</span></h1><p>For diaspora professionals balancing full-time work with the ambition to build something of their own. Grow your personal brand, digital visibility and income opportunities through expert-led coaching and strategic business solutions.</p><div className="actions"><Button to="/programs">Explore Our Programmes</Button><BookCallButton/><Button secondary>Work With Us</Button></div></div></div></section><Impact/><section className="intro section shell" id="introduction"><Eyebrow>Introducing {brandName}</Eyebrow><div><h2>Your experience is valuable.<br/><span>Let’s make it visible.</span></h2><div><p>{brandName} ({companyName}) is a company registered in the United Kingdom.</p><p>You have skills, ambition and a career you’ve worked hard to build. We help you take the next step: showing up with clarity and turning your experience into new professional possibilities.</p><p>Our approach combines expert guidance, practical implementation and accountability, so you can make measurable progress alongside real life.</p><Link className="text-link" to="/about">Get to know {brandName} <ArrowUpRight size={17}/></Link></div></div></section><ServicesBlock/><section className="accelerator-feature"><div className="shell feature-grid"><div><Eyebrow>OUR FLAGSHIP PROGRAMME</Eyebrow><span className="program-kicker">30 DAYS. A NEW DIRECTION.</span><h2>Less watching.<br/>More <em>becoming.</em></h2><p>The Irresistible 30-Day Digital Freedom Accelerator helps you move from learning to doing, with live coaching, practical LinkedIn strategy and a community that keeps you moving.</p><Button to={acceleratorPath}>Explore the Accelerator</Button></div><div className="feature-panel"><span className="mini-label">YOUR NEXT CHAPTER, IN MOTION</span><div className="feature-number">30<span>days of<br/>live coaching</span><ArrowUpRight size={50}/></div>{['Build a stronger LinkedIn presence','Put your strategy into practice','Review your progress every week','Grow with community accountability'].map((x,i)=><div className="feature-row" key={x}><span>0{i+1}</span>{x}<Check size={17}/></div>)}</div></div></section><ProgramsBlock/><WhyDeravin/><Leadership/><BookShowcase/><StoriesBlock/><FinalCTA/></>}
function PageHero({eyebrow,title,text,className='',image,position='center'}){return <section className={`page-hero ${className}`} style={{'--page-hero-image':`url("${image}")`,'--page-hero-position':position}}><div className="shell"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p></div></section>}
function CertificateViewer({ certificate, onClose }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    dialog.current.showModal()
    closeButton.current.focus()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="certificate-viewer"
      aria-labelledby="certificate-viewer-title"
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className="certificate-viewer__toolbar">
        <h2 id="certificate-viewer-title">{certificate.title}</h2>
        <div className="certificate-viewer__actions">
          <button type="button" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? 'Fit to screen' : 'Zoom in'}
          </button>
          <button ref={closeButton} type="button" aria-label="Close certificate" onClick={() => dialog.current.close()}>
            <X size={20} aria-hidden="true"/>
          </button>
        </div>
      </div>
      <div
        className="certificate-viewer__image-area"
        data-zoomed={zoomed}
        role="region"
        aria-label="Certificate image"
        tabIndex={0}
      >
        <img src={certificate.image} alt={`Certificate: ${certificate.title}`}/>
      </div>
    </dialog>
  )
}

function Certificates() {
  const rail = useRef(null)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  function slide(direction) {
    const track = rail.current
    const card = track.querySelector('.credential-card')
    track.scrollBy({ left: direction * (card ? card.getBoundingClientRect().width + 20 : 360), behavior: 'smooth' })
  }

  return (
    <section className="credentials">
      <div className="credentials__container">
        <div className="credentials__header">
          <div className="credentials__eyebrow">Professional learning</div>
          <h2 className="credentials__title">Experience supported by learning.</h2>
          <p className="credentials__intro">Certificates and professional development completed by our founder.</p>
        </div>
        <div className="credentials__carousel">
          <button className="credentials__arrow" type="button" onClick={() => slide(-1)} aria-label="Previous certificates">
            <ArrowLeft size={18}/>
          </button>
          <div className="credentials__grid" ref={rail} tabIndex={0} aria-label="Certificates" aria-roledescription="carousel">
            {certificates.map((certificate, index) => (
              <article
                key={certificate.id}
                className="credential-card"
                role="group"
                aria-roledescription="slide"
                aria-label={`Certificate ${index + 1} of ${certificates.length}`}
              >
                <button
                  className="credential-card__preview"
                  type="button"
                  aria-label={`View certificate: ${certificate.title}`}
                  aria-haspopup="dialog"
                  onClick={event => {
                    event.currentTarget.focus({ preventScroll: true })
                    setSelectedCertificate(certificate)
                  }}
                >
                  <span className="credential-card__document">
                    <img className="credential-card__image" src={certificate.image} alt="" loading="lazy" decoding="async"/>
                  </span>
                  <span className="credential-card__enlarge">View certificate</span>
                </button>
                <div className="credential-card__content">
                  <span className="credential-card__number">0{index + 1}</span>
                  <h3 className="credential-card__title">{certificate.title}</h3>
                  <p className="credential-card__issuer">{certificate.issuer}</p>
                  <p className="credential-card__description">{certificate.detail}</p>
                  <div className="credential-card__footer">
                    <span className="credential-card__date">{certificate.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <button className="credentials__arrow" type="button" onClick={() => slide(1)} aria-label="Next certificates">
            <ArrowRight size={18}/>
          </button>
        </div>
      </div>
      {selectedCertificate && <CertificateViewer certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)}/>}
    </section>
  )
}

function About(){return <><PageHero className="image-hero hero-about" image="/images/hero-about.webp" position="center top" eyebrow={`About ${brandName}`} title={<>Built around people.<br/><span>Focused on possibility.</span></>} text={`We help professionals build digital visibility, develop valuable skills and create new professional and income opportunities. ${companyName} is registered in the United Kingdom.`}/><section className="section shell intro"><Eyebrow>Our purpose & approach</Eyebrow><div><h2>From potential<br/><span>to practical progress.</span></h2><div><p>{companyName} is registered in the United Kingdom. It brings together personal brand development, organic LinkedIn strategy and practical business guidance for professionals ready to grow beyond their current role.</p><p>We focus on clear positioning, expert guidance, implementation and accountability. Each step is grounded in your experience, goals and available time.</p><ul>{['Clarity before complexity','Practical action alongside learning','Accountability that supports progress','Confidence built through implementation'].map(v=><li key={v}>{v}</li>)}</ul></div></div></section><Founder/><Impact/><Outcomes countries/><ServicesBlock/><Certificates/><AmbassadorShowcase/><FinalCTA/></>}
function Services(){return <><PageHero className="image-hero hero-services" image="/images/hero-services.webp" position="center top" eyebrow="Our services" title={<>Be seen. Be known.<br/><span>Build what’s next.</span></>} text="Strategic support for your digital presence, personal brand and professional opportunities. Choose the expertise and level of guidance that fits your goals."/><ServicesBlock full/><ServiceComparison/><ProgramsBlock/><WhyDeravin/><FinalCTA/></>}
function Programs(){return <><PageHero className="image-hero hero-programmes" image="/images/hero-programmes.webp" position="center top" eyebrow="Programmes & services" title={<>One ambition.<br/><span>Three ways forward.</span></>} text={`Whether you want to learn alongside a group, build with personal guidance or have your strategy implemented, there’s a way to work with ${brandName}.`}/><ProgramsBlock/><ServiceComparison/><WhyDeravin/><FinalCTA/></>}
function Accelerator(){return <>
 <PageHero className="accelerator-hero" eyebrow="Irresistible 30-Day Digital Freedom Accelerator" title={<>You’ve built a career abroad on one salary and a lot of shifts. <span>In 30 days, live and coached, we build you a second one — starting on LinkedIn.</span></>} text="For diaspora professionals ready to stop buying courses they never finish, and start building a digital income with a coach who’s done it, and done it with hundreds of people just like you."/>
 <section className="shell program-intro"><p>The aim is to build the foundations of a digital income opportunity through a stronger professional presence. The headline describes that ambition: income, a second career, clients and follower growth are not guaranteed in 30 days or otherwise.</p><Button to="/contact?service=30-Day%20Digital%20Freedom%20Accelerator">Register Your Interest</Button><p className="fine">Live, coach-led group learning · Practical implementation · Weekly reviews · Community accountability. Enquire for confirmed session times, dates and investment.</p></section>
 <section className="section stories"><div className="shell split"><div><Eyebrow>Sound familiar?</Eyebrow><h2>Ability isn’t the issue.<br/><span>Finding a way forward is.</span></h2><p>Long shifts. One income. A calendar shaped by work. You want to build something of your own, but your time and energy already have demands on them.</p><p>Perhaps you’ve bought courses you haven’t finished, polished a LinkedIn profile that still feels invisible, or struggled to turn your experience into client conversations. Without structured implementation, coaching and accountability, it can be hard to stay with it.</p></div><div><Eyebrow>A practical way forward</Eyebrow><h2>A system. A coach.<br/><span>People beside you.</span></h2><p>The accelerator brings live guidance and weekly implementation reviews into a structured 30-day experience, with a personal roadmap built around your goals.</p><p>Work on your LinkedIn presence, personal brand, content and lead generation. Put what you learn into practice with feedback and a community building alongside you.</p></div></div></section>
 <section className="section shell"><Eyebrow>The direction we work towards</Eyebrow><h2>From standing still<br/><span>to moving with purpose.</span></h2><div className="transformation">{[['Dependence on one income','Actively building additional digital income opportunities'],['Limited LinkedIn visibility','A stronger professional presence and relevant conversations'],['Unfinished courses','Structured, coached implementation'],['Uncertainty','A clear personal roadmap'],['Limited confidence','Confidence to show up and share your expertise']].map(([a,b])=><div key={a}><span>{a}</span><ArrowRight size={20}/><strong>{b}</strong></div>)}</div><p className="fine">These are intended outcomes. Progress depends on your starting point, circumstances and implementation.</p></section>
 <Deliverables/><WhyDeravin/><Founder/><Impact/><Outcomes/><StoriesBlock/><ServiceComparison/>
 <section className="section shell faq"><div><Eyebrow>Your questions, answered</Eyebrow><h2>A little more clarity.</h2><p>Have a question about your situation? <Link to="/contact">Talk to us.</Link></p></div><div>{faqs.map(([question,answer])=><AnimatedFAQ key={question} question={question} answer={answer}/>)}</div></section><AcceleratorClosing/>
 </>}
function SuccessStories(){return <><PageHero className="image-hero hero-stories" image="/images/hero-stories.webp" position="center top" eyebrow="Success stories" title={<>Real experiences.<br/><span>Individual journeys.</span></>} text="A look at the progress and community feedback from our founder’s coaching and training work."/><Impact/><BookShowcase/><Outcomes countries/><section className="section shell"><Eyebrow>In their own words</Eyebrow><h2>Feedback from the community.</h2><Evidence/><p className="fine">Original feedback screenshots from our existing library. Select a screenshot to read it in full. Individual experiences do not guarantee similar outcomes.</p></section><FinalCTA/></>}
function Contact(){
 const [params]=useSearchParams();const [form,setForm]=useState({name:'',email:'',phone:'',service:'',message:'',consent:false});const [errors,setErrors]=useState({});const formRef=useRef(null)
 useEffect(()=>{setForm(current=>({...current,service:params.get('service')||''}))},[params])
 const change=e=>setForm(f=>({...f,[e.target.name]:e.target.type==='checkbox'?e.target.checked:e.target.value}))
 const validate=()=>{const next=validateEnquiry(form);setErrors(next);if(Object.keys(next).length){requestAnimationFrame(()=>formRef.current?.querySelector('[aria-invalid="true"]')?.focus());return false}return true}
 const links=buildEnquiryLinks(form,contactEmail)
 const submit=e=>{e.preventDefault();if(validate())window.open(links.gmail,'_blank','noopener,noreferrer')}
 const choices=[...programs.map(p=>p.name),...expertise.map(s=>s.title),'General enquiry']; const field=(name,label,type='text')=><label key={name} htmlFor={name}>{label}<input id={name} name={name} type={type} value={form[name]} onChange={change} autoComplete={{name:'name',email:'email',phone:'tel'}[name]} required={name!=='phone'} maxLength={name==='name'?150:name==='phone'?50:254} aria-invalid={!!errors[name]} aria-describedby={errors[name]?`${name}-error`:undefined}/>{errors[name]&&<small id={`${name}-error`} className="error">{errors[name]}</small>}</label>
 return <><PageHero className="image-hero hero-contact" image="/images/hero-contact.webp" position="center top" eyebrow="Contact & enquiries" title={<>Your goals.<br/><span>Our next conversation.</span></>} text="Tell us where you are, what you want to build and the kind of support you’re looking for."/><section className="section shell contact-grid"><div><Eyebrow>LET’S CONNECT</Eyebrow><h2>Bring your ambition.<br/><span>We’ll start there.</span></h2><p>Discuss a programme, explore coaching or ask about implementation support.</p><a className="contact-link" href={linkedIn} target="_blank" rel="noreferrer"><BadgeCheck size={20}/>Connect with our founder<ArrowUpRight size={18}/></a><a className="contact-link" href={consulting} target="_blank" rel="noreferrer">Visit Gyee Consulting<ArrowUpRight size={18}/></a>{contactEmail&&<a className="contact-link" href={`mailto:${contactEmail}`}>{contactEmail}<ArrowUpRight size={18}/></a>}<p className="fine">{companyName} is registered in the United Kingdom and serves clients globally.<br/>Prepare an email enquiry for the DVG team. We’ll respond using the email address you provide.</p></div><form ref={formRef} onSubmit={submit} noValidate><div className="form-two">{field('name','Full name')}{field('email','Email address','email')}</div>{field('phone','Phone number (optional)','tel')}<label htmlFor="service">Service or programme of interest<select id="service" name="service" value={form.service} onChange={change} required aria-invalid={!!errors.service} aria-describedby={errors.service?'service-error':undefined}><option value="">Select an option</option>{!choices.includes(form.service)&&form.service&&<option>{form.service}</option>}{choices.map(s=><option key={s}>{s}</option>)}</select>{errors.service&&<small id="service-error" className="error">{errors.service}</small>}</label><label htmlFor="message">How can we help?<textarea id="message" name="message" value={form.message} rows="5" maxLength={5000} required onChange={change} aria-invalid={!!errors.message} aria-describedby={errors.message?'message-error':undefined}/>{errors.message&&<small id="message-error" className="error">{errors.message}</small>}</label><label className="consent"><input name="consent" type="checkbox" checked={form.consent} onChange={change} aria-invalid={!!errors.consent} aria-describedby={errors.consent?'consent-error':undefined}/><span>I agree to my details being used to respond to this enquiry. <Link to="/privacy">Privacy Policy</Link></span></label>{errors.consent&&<small id="consent-error" className="error">{errors.consent}</small>}<div className="enquiry-actions"><button className="button" type="submit" aria-describedby="email-instruction">Send Message<ArrowUpRight size={17}/></button><p id="email-instruction" className="fine">Your email application will open with your enquiry ready to send.</p></div></form></section></>}
function Legal({privacy=false}){return <><PageHero eyebrow={brandName} title={privacy?'Privacy Policy':'Terms & Conditions'} text="Information about using this website and contacting our company."/><section className="section shell legal">{privacy?<><h2>Information you choose to share</h2><p>When you complete the enquiry form, this website prepares a Gmail draft containing your name, email address, optional phone number, selected service or programme, message and consent. Opening a draft does not send your enquiry. The website does not store the form details or submit them to a form delivery service. Google processes the details when you open or send the draft under its own privacy terms. Do not include sensitive information in the form.</p><p>If you choose a direct contact option, information you share is handled through that service. LinkedIn and Gyee Consulting have their own privacy practices.</p><h2>Questions about your information</h2><p>Contact us through the options on our <Link to="/contact">contact page</Link> to ask about information you have shared.</p></>:<><h2>Using this website</h2><p>This website provides general information about {companyName}, its founder, coaching and services. Programme participation does not guarantee follower growth, clients, earnings or other professional outcomes.</p><h2>Services and enrolment</h2><p>Enquiries and registrations of interest are not purchases or confirmed enrolment. The scope, schedule, fees and applicable service terms must be agreed before engaging a service.</p><h2>Website materials</h2><p>Website materials remain the property of their respective owners. Contact us before reusing materials.</p></>}</section></>}
function Metadata(){const {pathname}=useLocation();useEffect(()=>{const meta=pageMetadata[pathname];const title=meta?.title||`Page Not Found | ${brandName}`;const description=meta?.description||`Explore ${brandName}.`;document.title=title;for(const [selector,value] of [['meta[name="description"]',description],['meta[property="og:title"]',title],['meta[property="og:description"]',description],['meta[name="twitter:title"]',title],['meta[name="twitter:description"]',description],['meta[property="og:url"]',productionUrl+pathname],['meta[name="robots"]',meta?'index,follow':'noindex,follow']])document.querySelector(selector)?.setAttribute('content',value);document.querySelector('link[rel="canonical"]')?.setAttribute('href',productionUrl+pathname);document.getElementById('program-schema')?.remove();if(pathname===acceleratorPath){const script=document.createElement('script');script.id='program-schema';script.type='application/ld+json';script.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Course',name:'Irresistible 30-Day Digital Freedom Accelerator',description,provider:{'@type':'Organization',name:companyName,url:productionUrl},url:productionUrl+pathname});document.head.append(script)}},[pathname]);return null}
export default function App(){const {pathname}=useLocation();usePageReveals(pathname);return <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user"><Metadata/><a className="skip" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1} key={pathname} className="page-enter"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/programs" element={<Programs/>}/><Route path={acceleratorPath} element={<Accelerator/>}/><Route path="/success-stories" element={<SuccessStories/>}/><Route path="/results" element={<Navigate to="/success-stories" replace/>}/><Route path="/testimonials" element={<Navigate to="/success-stories" replace/>}/><Route path="/credentials" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/work-with-us" element={<Navigate to="/contact" replace/>}/><Route path="/privacy" element={<Legal privacy/>}/><Route path="/terms" element={<Legal/>}/><Route path="*" element={<section className="section shell"><Eyebrow>404</Eyebrow><h1>Page not found.</h1><p>Let’s get you back on track.</p><Button to="/">Return Home</Button></section>}/></Routes></main><Footer/></MotionConfig></LazyMotion>}
