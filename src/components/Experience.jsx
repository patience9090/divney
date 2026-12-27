import { useEffect, useId, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'

// Content is visible in server HTML. Motion is progressive enhancement only.
export function usePageReveals(pathname) {
 const reduce = useReducedMotion()
 useEffect(() => {
  if (reduce !== false || !('IntersectionObserver' in window)) return
  const running = new Set()
  const selector = 'main section:not(.corporate-hero) h2, main .section-heading > div > p, main .intro > div > div, main .expertise-grid > article, main .program-grid > article, main .leadership-profile > *, main .founder > *, main .feature-panel, main .deliverables > div, main .why-grid > article, main .outcome-grid > article, main .bonus-grid > article, main .transformation > div'
  const observer = new IntersectionObserver(entries => {
   for (const entry of entries) {
    if (!entry.isIntersecting) continue
    const node = entry.target
    observer.unobserve(node)
    // Skip content already above the viewport and never make a readable element disappear.
    if (entry.boundingClientRect.bottom < 0 || !node.animate) continue
    const siblings = node.parentElement?.children
    const stagger = node.matches('article, .deliverables > div, .transformation > div') ? Math.min(Array.from(siblings || []).indexOf(node) % 3, 2) * 80 : 0
    const image = node.matches('.founder-image, .leadership-profile > img')
    const animation = node.animate([
     { opacity: 0, transform: image ? 'translateY(22px) scale(.96)' : 'translateY(30px)' },
     { opacity: 1, transform: 'none' }
    ], { duration: image ? 850 : 680, delay: stagger, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' })
    running.add(animation)
    animation.finished.then(() => running.delete(animation)).catch(() => {})
   }
  }, { threshold: .12, rootMargin: '0px 0px -24px 0px' })
  const frame = requestAnimationFrame(() => document.querySelectorAll(selector).forEach(node => observer.observe(node)))
  return () => { cancelAnimationFrame(frame); observer.disconnect(); running.forEach(animation => animation.cancel()) }
 }, [pathname, reduce])
}

export function CountUp({value, label}) {
 const ref = useRef(null)
 const visible = useInView(ref, { once: true, amount: .6 })
 const reduce = useReducedMotion()
 const [progress, setProgress] = useState(null)
 useEffect(() => {
  if (!visible || reduce !== false) return
  const controls = animate(0, 1, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setProgress })
  return () => controls.stop()
 }, [visible, reduce])
 let display = value
 if (progress !== null && reduce === false) {
  const numbers = value.match(/\d[\d,]*/g) || ['0']
  const target = Number(numbers.at(-1).replaceAll(',', ''))
  const isRange = numbers.length > 1
  const start = isRange ? Number(numbers[0].replaceAll(',', '')) : 0
  const n = Math.round(start + (target - start) * progress).toLocaleString('en-GB')
  display = `${isRange ? `${numbers[0]} → ` : ''}${n}${value.endsWith('+') ? '+' : ''}`
 }
 return <div ref={ref} className="impact-metric"><strong><span className="sr-only">{value}</span><span className="counter-visual" aria-hidden="true">{display}</span></strong><span>{label}</span></div>
}

export function TestimonialCarousel({items}) {
 const id = useId()
 const track = useRef(null)
 const [position,setPosition] = useState({index:0, last:0})
 const reduce = useReducedMotion()
 useEffect(() => {
  const node = track.current
  if (!node) return
  let frame
  const measure = () => {
   cancelAnimationFrame(frame)
   frame = requestAnimationFrame(() => {
    const first = node.firstElementChild
    const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(node).columnGap || 0) : 1
    const last = Math.max(0, Math.ceil((node.scrollWidth - node.clientWidth - 2) / step))
    setPosition({index:Math.min(last,Math.round(node.scrollLeft / step)),last})
   })
  }
  measure()
  node.addEventListener('scroll',measure,{passive:true})
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
  observer?.observe(node)
  return () => {cancelAnimationFrame(frame);node.removeEventListener('scroll',measure);observer?.disconnect()}
 }, [items.length])
 const go = index => {
  const node=track.current;const first=node?.firstElementChild
  if(!first)return
  const step=first.getBoundingClientRect().width + parseFloat(getComputedStyle(node).columnGap || 0)
  node.scrollTo({left:step * index,behavior:reduce?'instant':'smooth'})
 }
 const keys = e => {
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(Math.min(position.last,Math.max(0,position.index+(e.key==='ArrowRight'?1:-1))))}
  if(e.key==='Home'){e.preventDefault();go(0)}
  if(e.key==='End'){e.preventDefault();go(position.last)}
 }
 return <section className="testimonial-carousel" aria-label="Community testimonials" aria-roledescription="carousel" onKeyDown={keys}>
  <p className="carousel-instructions" id={`${id}-help`}>Read the original feedback. Swipe, scroll or use the arrow controls. Select an image to open it in full.</p>
  <div className="carousel-track" id={`${id}-track`} ref={track} tabIndex={0} aria-label="Testimonial slides" aria-describedby={`${id}-help`}>
   {items.map((item,i)=><figure className="carousel-slide" key={item.id} role="group" aria-roledescription="slide" aria-label={`${i+1} of ${items.length}`}><a href={item.image} target="_blank" rel="noreferrer" aria-label={`Open ${item.alt}`}><img src={item.image} width={item.width||600} height={item.height||450} alt={item.alt} loading="lazy" decoding="async"/></a><figcaption>{item.name||'Community feedback'}<span>From our founder’s training & community work</span></figcaption></figure>)}
  </div>
  <div className="carousel-controls"><div className="carousel-arrows"><button type="button" className="icon-button" onClick={()=>go(position.index-1)} disabled={position.index===0} aria-label="Previous testimonials" aria-controls={`${id}-track`}><ArrowLeft size={19}/></button><button type="button" className="icon-button" onClick={()=>go(position.index+1)} disabled={position.index>=position.last} aria-label="Next testimonials" aria-controls={`${id}-track`}><ArrowRight size={19}/></button></div><div className="carousel-pagination" aria-label="Testimonial positions">{Array.from({length:position.last+1},(_,i)=><button key={i} type="button" onClick={()=>go(i)} aria-label={`Go to testimonial position ${i+1}`} aria-current={position.index===i?'true':undefined}><span/></button>)}</div><span className="carousel-status" role="status" aria-live="polite">Position {position.index+1} of {position.last+1}</span></div>
 </section>
}

// Native details remain keyboard-accessible and work in pre-rendered HTML without JS.
export function AnimatedFAQ({question,answer}) {
 const ref=useRef(null)
 const animation=useRef(null)
 const reduce=useReducedMotion()
 const intended=useRef(null)
 useEffect(()=>()=>animation.current?.cancel(),[])
 const toggle=e=>{
  if(reduce!==false)return
  const node=ref.current
  if(!node?.animate)return
  e.preventDefault()
  const from=node.getBoundingClientRect().height
  const opening=intended.current===null?!node.open:!intended.current
  intended.current=opening
  animation.current?.cancel()
  node.open=true
  const to=opening?node.getBoundingClientRect().height:node.querySelector('summary').getBoundingClientRect().height + 1
  node.style.overflow='hidden'
  node.dataset.expanded=String(opening)
  const a=node.animate({height:[`${from}px`,`${to}px`]},{duration:340,easing:'cubic-bezier(.22,1,.36,1)'})
  animation.current=a
  a.onfinish=()=>{node.open=opening;node.style.overflow='';delete node.dataset.expanded;intended.current=null;animation.current=null}
 }
 return <details ref={ref} className="animated-faq"><summary onClick={toggle}>{question}<ChevronDown size={19}/></summary><div className="faq-answer"><p>{answer}</p></div></details>
}

// No schedule copy is bundled here. This component is used only by the private draft preview.
export function ProgramTimeline({stages}) {
 const ref=useRef(null)
 const [active,setActive]=useState(0)
 const reduce=useReducedMotion()
 const [progress,setProgress]=useState(0)
 useEffect(()=>{
  const node=ref.current;if(!node)return
  let frame
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const rect=node.getBoundingClientRect();setProgress(Math.max(0,Math.min(1,(window.innerHeight*.8-rect.top)/(rect.height*.85))))})}
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[])
 return <section className="section shell program-timeline" ref={ref}><p className="eyebrow">30 days · proposed delivery sequence</p><h2>A practical path, step by step.</h2><div className="timeline-layout"><div role="tablist" aria-label="Programme weeks" className="timeline-tabs" aria-orientation="vertical"><span className="timeline-line" aria-hidden="true" style={{transform:`scaleY(${reduce?1:progress})`}}/>{stages.map((stage,i)=><button key={stage.title} type="button" role="tab" aria-selected={active===i} id={`week-tab-${i}`} aria-controls={`week-panel-${i}`} tabIndex={active===i?0:-1} onClick={()=>setActive(i)} onKeyDown={e=>{const key=e.key;if(!['ArrowDown','ArrowUp','Home','End'].includes(key))return;e.preventDefault();const next=key==='Home'?0:key==='End'?stages.length-1:(i+(key==='ArrowDown'?1:stages.length-1))%stages.length;setActive(next);e.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next].focus()}}><span>0{i+1}</span><span>Week {i+1}<strong>{stage.title}</strong></span></button>)}</div>{stages.map((stage,i)=><div role="tabpanel" id={`week-panel-${i}`} aria-labelledby={`week-tab-${i}`} hidden={active!==i} tabIndex={0} key={stage.title}><span className="mini-label">Week {i+1}</span><h3>{stage.title}</h3><p>{stage.description}</p></div>)}</div></section>
}
