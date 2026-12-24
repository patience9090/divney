import { programs } from './corporate'

export const deliverableDetails = [
 ['30 days of live coaching', 'Learn live with a coach, with access to guidance and feedback as you put the work into practice.'],
 ['LinkedIn profile transformation', 'Position your profile around the value you offer, so it communicates more than your employment history.'],
 ['Content calendar', 'A structured plan to help you decide what to share, rather than starting with a blank page.'],
 ['AI prompt vault', 'Create content more efficiently while keeping your own voice and perspective.'],
 ['DM scripts', 'Start conversations with potential clients with clearer direction and a more natural approach.'],
 ['Lead generation framework', 'A repeatable framework for building visibility and creating opportunities for relevant conversations.'],
 ['Accountability community', 'Build alongside people doing the work at the same time, with shared support and accountability.'],
 ['Weekly implementation reviews', 'Review what you have put into practice, receive feedback and keep your learning moving into action.'],
 ['Personalised roadmap', 'A direction tailored to your own goals, rather than a one-size-fits-all plan.'],
 ['Full replay access', 'Revisit coaching sessions and return to the work when you miss a live session.'],
 ['Graduation certificate', 'Shareable recognition of the work you completed, including on your LinkedIn profile.'],
 ['Priority Academy waitlist access', 'Priority access to the Academy waitlist when you are ready to explore your next stage.']
]
export const bonuses = [
 ['Priority Academy access', 'Priority waitlist access and founder pricing before the Academy opens to the public.'],
 ['Full replay library', 'Return to the sessions to revisit what you learned and continue putting it into practice.'],
 ['Graduation certificate', 'Shareable recognition of your completion and the work you put in.']
]
export const whyDeravin = [
 ['Built around working life', 'For diaspora professionals balancing full-time employment with the ambition to build something of their own.'],
 ['A starting point for beginners', 'Clear positioning and confidence coaching help you begin, even without an established online presence.'],
 ['Live support, practical action', 'Coach-led learning, a personal roadmap and weekly implementation reviews keep the focus on doing the work.'],
 ['Community that keeps you moving', 'Build alongside others with shared accountability, rather than working through information on your own.'],
 ['Three strengths, one approach', 'Organic growth, personal brand confidence and lead generation work together to support your goals.'],
 ['Experience brought into the room', 'Our founder brings her own organic LinkedIn growth and the experience of coaching more than 600 people across 10 countries.']
]
export const outcomes = [
 ['A stronger professional presence', 'One student grew from 400 followers in December 2024 to over 9,000 in under a year. Other students reached 3,000–4,000 followers. These are individual, client-reported experiences.'],
 ['Conversations that open doors', 'Students have reported generating inbound leads and landing their first paying LinkedIn clients through their growing professional presence.'],
 ['Visibility beyond the profile', 'She has been invited to various speaking engagements and professional collaborations across different platforms, organisations and communities, sharing her knowledge and experience with diverse audiences.'],
 ['Confidence to begin', 'Some of the most meaningful progress has come from complete beginners finding the confidence to show up and develop a visible presence.']
]
export const namedCountries = ['United Kingdom', 'United States', 'Nigeria', 'Ghana', 'Germany', 'Benin Republic', 'Bangladesh', 'Kenya', 'Canada']
export const comparisonRows = [
 ['Delivery', 'Live group coaching', 'Weekly one-to-one coaching', 'Professional implementation'],
 ['Your role', 'Learn and implement with your cohort', 'Implement with personalised guidance', 'Have the company implement your strategy'],
 ['Core support', 'Personal roadmap, community and weekly reviews', 'Personal profile audits and direct accountability', 'Profile, brand, content strategy and lead-generation system'],
 ['Investment', ...programs.map(program=>program.price)]
]
