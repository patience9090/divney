import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { brandName, founderKnownAs, bookCallUrl } from '../data/corporate'
export const Button = ({to='/contact',children,secondary=false}) => <Link className={`button ${secondary?'secondary':''}`} to={to}>{children}<ArrowUpRight size={17}/></Link>
export const Eyebrow = ({children}) => <p className="eyebrow"><span/>{children}</p>
export const BookCallButton = ({className=''}) => bookCallUrl ? <a className={`button secondary ${className}`} href={bookCallUrl} target="_blank" rel="noopener noreferrer">Book a Call with {founderKnownAs}<ArrowUpRight size={17}/></a> : null
export const Logo = () => <Link to="/" className="logo" aria-label={`${brandName} home`}><span className="logo-asset"><img className="logo-image" src="/images/deravin-global-logo-transparent.webp" width="2172" height="724" alt={brandName} decoding="async"/></span></Link>
