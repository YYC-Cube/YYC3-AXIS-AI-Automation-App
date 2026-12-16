import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/></>,
  activity: <><path d="M3 12h4l3-7 4 14 3-7h4"/></>,
  memory: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/><rect x="10" y="10" width="4" height="4" rx=".5"/></>,
  settings: <><path d="m9 3-.7 2.6-2 .9-2.5-.7L2 9l1.9 1.9v2.2L2 15l1.8 3.2 2.5-.7 2 .9L9 21h4l.7-2.6 2-.9 2.5.7L20 15l-1.9-1.9v-2.2L20 9l-1.8-3.2-2.5.7-2-.9L13 3z"/><circle cx="11" cy="12" r="3"/></>,
  spark: <><path d="M12 2 14.5 9.5 22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/><path d="m19 2 1 3 3 1m-3-1-1 3"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10m-8 13h4"/></>,
  mic: <><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6"/></>,
  up: <path d="M12 19V5m-6 6 6-6 6 6"/>,
  right: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  chevron: <path d="m9 5 7 7-7 7"/>,
  back: <path d="M20 12H4m7-7-7 7 7 7"/>,
  alarm: <><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6m17-3 3 3M6 19l-2 2m14-2 2 2"/></>,
  message: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H4l1.6-3.2A7.5 7.5 0 1 1 20 11.5ZM8 11h8m-8 4h5"/>,
  phone: <path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z"/>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/></>,
  weather: <><path d="M7 11a4 4 0 1 1 7-3m-4-5V1M5 5 3 3m2 6H2"/><path d="M8 20a4 4 0 1 1 1-7 6 6 0 0 1 11 2 2.6 2.6 0 0 1 0 5Z"/></>,
  device: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2m-2-13h2"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  shield: <><path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  trash: <><path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v1"/></>,
  link: <><path d="m10 13 4-4m-6 6-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m4 1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0" transform="translate(1 0)"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/></>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name] || paths.spark}</svg>
}
function Logo() {
  return <span className="inline-flex items-center gap-2.5"><svg aria-hidden="true" width="31" height="31" viewBox="0 0 32 32" fill="none"><path d="M16 2.5 29.5 16 16 29.5 2.5 16 16 2.5Z" stroke="#00D9FF" strokeWidth="1.4"/><path d="m9 19 7-10 7 10M12 15.5h8m-4 3v5" stroke="#9BF2FF" strokeWidth="1.4" strokeLinecap="round"/><circle cx="16" cy="2.5" r="1.8" fill="#aaf6ff"/><circle cx="29.5" cy="16" r="1.5" fill="#00D9FF"/></svg><span className="font-display text-[25px] leading-none font-bold tracking-[.22em]">AXIS</span></span>
}

const sphere = Array.from({ length: 24 }, (_, row) => {
  const theta = (row + 1) * Math.PI / 25
  return Array.from({ length: 54 }, (_, col) => {
    const phi = col * Math.PI * 2 / 54 + row * .14
    const x = Math.sin(theta) * Math.cos(phi), y = Math.cos(theta), z = Math.sin(theta) * Math.sin(phi)
    return { x: 310 + 101 * (x * .91 + y * .414), y: 150 + 101 * (y * .91 - x * .414), z }
  }).filter(p => p.z > -.16)
}).flat()
const stars = Array.from({ length: 73 }, (_, i) => ({ x: (i * 197.73 + 107) % 616, y: (i * 113.17 + 19) % 296, r: i % 8 === 0 ? 1.35 : .55 }))
const strands = Array.from({ length: 17 }, (_, i) => {
  const pts = Array.from({ length: 121 }, (_, j) => {
    const a = j * Math.PI / 60
    const r = 97 + 7 * Math.sin(3 * a + i * .15)
    const x = r * Math.cos(a), y = (26 + i * 2.6) * Math.sin(a) + 11 * Math.sin(2 * a + i * .19)
    const tilt = -.64 + i * .059
    return `${(310 + x * Math.cos(tilt) - y * Math.sin(tilt)).toFixed(1)},${(150 + x * Math.sin(tilt) + y * Math.cos(tilt)).toFixed(1)}`
  })
  return `M${pts.join('L')}`
})
function Orb({ className = '' }: { className?: string }) {
  const id = useId()
  return <svg aria-hidden="true" viewBox="75 0 470 300" className={`w-full overflow-visible ${className}`} fill="none">
    <defs>
      <radialGradient id={`${id}halo`}><stop stopColor="#3063ef" stopOpacity=".35"/><stop offset=".52" stopColor="#1b4eca" stopOpacity=".2"/><stop offset="1" stopColor="#121f49" stopOpacity="0"/></radialGradient>
      <radialGradient id={`${id}body`} cx=".38" cy=".32" r=".74"><stop stopColor="#11193b"/><stop offset=".7" stopColor="#111941"/><stop offset=".9" stopColor="#202c77"/><stop offset="1" stopColor="#6546c3"/></radialGradient>
      <linearGradient id={`${id}ice`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#e1ffff"/><stop offset=".23" stopColor="#2ae9ff"/><stop offset=".55" stopColor="#3a79fd"/><stop offset=".82" stopColor="#aa68ff"/><stop offset="1" stopColor="#e6aaff"/></linearGradient>
      <linearGradient id={`${id}pink`} x1="0" x2="1" y1="1" y2="0"><stop stopColor="#4b61ef"/><stop offset=".46" stopColor="#b777ff"/><stop offset=".68" stopColor="#945aff"/><stop offset="1" stopColor="#57eaff"/></linearGradient>
      <filter id={`${id}blur`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <ellipse cx="310" cy="150" rx="270" ry="151" fill={`url(#${id}halo)`}/>
    {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={i % 3 ? '#6ddaff' : '#ba88ff'} opacity={i % 8 === 0 ? .8 : .29}/>)}
    <g stroke="#385797" strokeWidth=".7"><ellipse cx="310" cy="150" rx="245" ry="59" transform="rotate(-12 310 150)" strokeDasharray="2 5"/><ellipse cx="310" cy="150" rx="199" ry="76" transform="rotate(15 310 150)" opacity=".46"/><circle cx="310" cy="150" r="119" strokeDasharray="1 6" opacity=".68"/><circle cx="310" cy="150" r="132" strokeDasharray="10 8 2 6" opacity=".45"/><path d="M77 150h86m293 0h86M310 12v20m0 235v20" opacity=".55"/></g>
    <circle cx="108" cy="177" r="3" fill="#5ef2ff"/><circle cx="497" cy="108" r="2.5" fill="#a583ff"/><circle cx="417" cy="235" r="2" fill="#7aefff"/>
    <g className="origin-center animate-orb">
      <circle cx="310" cy="150" r="101" fill={`url(#${id}body)`}/>
      <circle cx="310" cy="150" r="102" stroke={`url(#${id}ice)`} strokeWidth="9" opacity=".78" filter={`url(#${id}blur)`}/>
      <circle cx="310" cy="150" r="101" stroke={`url(#${id}ice)`} strokeWidth="1.6"/>
      <path d="M214 124a100 100 0 0 1 148-59M400 190a100 100 0 0 1-124 55" stroke={`url(#${id}ice)`} strokeWidth="3.2" strokeLinecap="round"/>
      {sphere.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.z > .85 ? 1.04 : .76} fill={p.y < 142 ? '#75dfff' : '#b67bff'} opacity={.18 + (p.z + .16) * .38}/>)}
      <path d={strands[4]} stroke="#28d8ff" strokeWidth="9" opacity=".75" filter={`url(#${id}blur)`}/><path d={strands[13]} stroke="#a359ff" strokeWidth="11" opacity=".9" filter={`url(#${id}blur)`}/>
      {strands.map((d, i) => <path key={i} d={d} stroke={`url(#${id}${i < 8 ? 'ice' : 'pink'})`} strokeWidth={i % 4 === 0 ? 1.65 : .85} opacity={i % 4 === 0 ? .88 : .48}/>)}
      <path d="M286 157v13m8-23v32m8-43v55m8-62v65m8-52v43m8-35v27m8-20v13" stroke="#a3f4ff" strokeWidth="2" strokeLinecap="round" opacity=".9"/>
    </g>
  </svg>
}

const agents = [
  { name: 'Device', icon: 'device', color: '#52deff', description: 'Alarms & device controls', detail: 'Prepare alarms and simple Android device actions, then check the simulated device state.', sample: 'Set an alarm for 6 AM.' },
  { name: 'Communication', icon: 'message', color: '#55efaf', description: 'Messages & calls', detail: 'Prepare messages and outgoing calls for review. A real Android implementation would use supported WhatsApp deep links and accessibility mechanisms, not an official WhatsApp API. Incoming call handling is conditional.', sample: 'Send Ali a WhatsApp message that the meeting is at 3 PM.' },
  { name: 'Browser', icon: 'globe', color: '#ba98ff', description: 'Web lookup & browsing', detail: 'Look up information within the planned AXIS in-app WebView. This demo uses sample pages and does not open or automate an external browser.', sample: "Check tomorrow's weather." },
  { name: 'Productivity', icon: 'briefcase', color: '#f3be79', description: 'Calendar, email & files', detail: 'Review sample Calendar, Gmail and Drive data. Changes to events and files require explicit approval.', sample: 'Summarize my unread Gmail messages.' },
]
const quick = [
  ['Set Alarm','alarm','Set an alarm for 6 AM.',0], ['Send Message','message',agents[1].sample,1], ['Make a Call','phone','Call Ali.',1],
  ['Open Browser','globe','Open the in-app browser.',2], ['Calendar','calendar',"Show today's calendar.",3], ['Weather','weather',agents[2].sample,0],
] as const
const suggestions = [agents[0].sample, 'Send Ali a WhatsApp message that I will be late.', agents[3].sample, agents[2].sample, 'Find a file in my Google Drive.']
const initialMemory = [
  { title: 'Morning alarm', label: 'Saved preference', text: 'Favorite weekday alarm time: 6:00 AM.', icon: 'alarm' },
  { title: 'Ali', label: 'Contact alias', text: 'Ali Khan · Sample WhatsApp contact.', icon: 'user' },
  { title: 'Morning check-in', label: 'Workflow history', text: 'Review today’s calendar and tomorrow’s weather.', icon: 'activity' },
  { title: 'Short summaries', label: 'Learned preference', text: 'Use concise bullet points when summarizing messages.', icon: 'spark' },
  { title: 'WhatsApp', label: 'Per-app skill', text: 'Prepare a message for explicit review before a simulated send.', icon: 'message' },
]
type Outcome = 'Verified' | 'Failed' | 'Cancelled'
type Task = { id: number; title: string; command: string; agent: number; date: number; status: Outcome; detail: string; seconds: number }
const seed: Task[] = [
  { id: 1, title: 'Morning alarm set', command: agents[0].sample, agent: 0, date: Date.now()-18*60_000, status: 'Verified', detail: 'Sample device alarm verified for 6:00 AM.', seconds: 4 },
  { id: 2, title: 'WhatsApp message to Ali', command: agents[1].sample, agent: 1, date: Date.now()-74*60_000, status: 'Verified', detail: 'Sample outgoing message verified: The meeting is at 3 PM.', seconds: 6 },
  { id: 3, title: 'Calendar overview', command: quick[4][2], agent: 3, date: Date.now()-26*3600_000, status: 'Verified', detail: 'Sample calendar checked: Project review at 3:00 PM.', seconds: 4 },
]
type Plan = { title: string; agent: number; critical: boolean; understanding: string; result: string; recipient?: string; app?: string; message?: string; error?: string }
function planFor(command: string): Plan {
  const s = command.toLowerCase()
  const plan = (title: string, agent: number, understanding: string, result: string, critical = false): Plan => ({ title, agent, understanding, result, critical })
  if (/\b(payment|pay|bank|banking|password|otp|one.time (passcode|code|password)|incoming call)\b/.test(s)) return { ...plan('Request not supported', 0, 'Check whether the requested action is in scope.', ''), error: 'This action is outside the AXIS prototype scope. No action was taken.' }
  if (/\b(send|message|whatsapp|call|bhejo|karo)\b/.test(s)) {
    const call = /\bcall\b/.test(s) && !/\bmessage\b/.test(s)
    const recipient = command.match(/\b(?:to|call|send)\s+([\p{L}][\p{L}'-]*)/iu)?.[1]
    const name = recipient && !/^(a|an|the|message|whatsapp)$/i.test(recipient) ? recipient : command.match(/\bAli\b/i)?.[0]
    const app = call ? 'Phone' : /\bwhatsapp\b/i.test(command) ? 'WhatsApp' : 'Messages'
    const message = !call ? command.match(/(?:\bthat\s+|:\s*|["“])(.+?)["”]?$/i)?.[1] : undefined
    return { ...plan(call ? `Outgoing call${name ? ` to ${name}` : ''}` : `${app} message${name ? ` to ${name}` : ''}`, 1, call ? 'Prepare an outgoing call for your approval.' : 'Prepare a message for your approval.', call ? `Sample call request to ${name} verified.` : `Sample ${app} message to ${name} verified: ${message}`, true), app, recipient: name, message, error: !name || (!call && !message) ? 'Include a recipient and, for a message, its text after “that” or a colon. Nothing was sent.' : undefined }
  }
  if (/\balarm\b|الارم/.test(s)) {
    const time = command.match(/\b\d{1,2}(?::\d{2})?\s*(?:a\.?m\.?|p\.?m\.?)\b|\b(?:[01]?\d|2[0-3]):[0-5]\d\b/i)?.[0].trim()
    const valid = time && (/m/i.test(time) ? /^(?:0?[1-9]|1[0-2])(?::[0-5]\d)?\s*[ap]/i.test(time) : true)
    return { ...plan('Set a device alarm', 0, time ? `Create an alarm for ${time}.` : 'Find the requested alarm time.', `Sample device alarm verified for ${time}.`, /\b(delete|cancel|disable|remove|change)\b/.test(s)), error: !valid ? 'Specify a valid alarm time, such as 6 AM or 06:00.' : /\b(delete|cancel|disable|remove|change)\b/.test(s) ? 'This demo supports setting alarms, not changing or deleting existing ones.' : undefined }
  }
  if (/\b(calendar|gmail|drive|file|event|schedule|email)\b/.test(s)) {
    const changes = /\b(add|book|create|update|delete|remove|move|schedule|cancel|edit)\b/.test(s)
    const app = /gmail|email/.test(s) ? 'Gmail' : /drive|file/.test(s) ? 'Google Drive' : 'Calendar'
    return { ...plan(`${app} ${changes ? 'change' : 'review'}`, 3, `${changes ? 'Prepare a sample change in' : 'Review sample data from'} ${app}.`, changes ? `Verified the approved change in the sample ${app} workflow.` : app === 'Gmail' ? 'Two sample unread messages: project slides are due Friday; Ali confirmed the 3 PM review.' : app === 'Google Drive' ? 'Sample match: AXIS FYP / Project Proposal.pdf.' : 'Sample calendar checked: Project review at 3:00 PM.' , changes), app }
  }
  if (/weather|mausam|موسم/.test(s)) {
    const day = /tomorrow|kal|کل/.test(s) ? new Date(Date.now()+86_400_000).toLocaleDateString(undefined,{ weekday:'long' }) : 'Today'
    return plan('Weather lookup', 2, `Check the sample forecast for ${day.toLowerCase()}.`, `${day}’s sample forecast: partly cloudy, 24°C. Checked against the demo forecast fixture; not live weather.`)
  }
  if (/\b(browser|webview|website|look up|search)\b/.test(s)) return plan('In-app browser', 2, 'Prepare a lookup in the AXIS in-app WebView.', 'Sample WebView page loaded and checked. No external browser was opened.')
  return { ...plan('No supported action found',0,'Match the request to an available agent.',''), error:'Try an alarm, message, outgoing call, weather lookup, or a Calendar, Gmail or Drive request.' }
}

const surface = 'rounded-[20px] border border-line bg-panel'
const iconBtn = 'grid size-12 shrink-0 place-items-center rounded-full text-muted transition active:bg-elevated active:text-ink'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-signal px-5 py-2.5 font-semibold text-[#04131e] transition active:bg-[#8dedff]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#43546d] bg-panel px-4 py-2.5 font-medium text-ink transition active:border-signal'
const inputStyle = 'min-h-12 w-full rounded-2xl border border-line bg-base px-4 text-ink placeholder:text-muted'
const nav = [['Home','home'],['Activity','activity'],['Command','spark'],['Memory','memory'],['Settings','settings']] as const
const settings = [['Profile','user','Your demo identity'],['Voice preferences','mic','Voice input and spoken responses'],['Language','globe','English, اردو and Roman Urdu'],['Accessibility','activity','Voice confirmation and motion'],['Notifications','bell','In-app task updates'],['Connected services','link','Preview supported apps'],['Permissions','device','Android permission requirements'],['Privacy and security','shield','Approval, verification and data'],['About AXIS','info','Architecture and guided tour']] as const
const intro = [
  ['Meet AXIS','Turn natural-language commands into planned, verifiable workflows. Ask in your own words; AXIS shows you what happens next.','spark'],
  ['Intelligent Agents','Four specialized agents handle device controls, communication, browsing, and productivity.','layers'],
  ['Secure Automation','Review critical actions before they run. Every demo action is checked, and voice controls are available without sending real data.','shield'],
]
function Dot({ color = '#39F5A3' }: { color?: string }) { return <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full" style={{background:color,boxShadow:`0 0 8px ${color}77`}}/> }
function Tag({ children, color = '#8cecff' }: { children: ReactNode; color?: string }) { return <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold" style={{ color, background:`${color}12`, borderColor:`${color}32` }}>{children}</span> }
function TileIcon({ icon, color, size = 40 }: {icon:string;color:string;size?:number}) { return <span className="grid shrink-0 place-items-center rounded-xl border" style={{width:size,height:size,color,background:`${color}12`,borderColor:`${color}30`}}><Icon name={icon} size={20}/></span> }
function Section({ title, icon, extra, children }: {title:string;icon:string;extra?:ReactNode;children:ReactNode}) {
  return <section><div className="mb-3 flex min-h-8 items-center justify-between gap-3"><h2 className="flex items-center gap-2.5 font-display text-xl font-bold tracking-[-.025em]"><span className="text-signal"><Icon name={icon} size={18}/></span>{title}</h2>{extra}</div>{children}</section>
}
function StatusBar() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 15_000)
    return () => window.clearInterval(timer)
  }, [])
  return <div aria-hidden="true" className="flex h-8 shrink-0 items-center justify-between px-6 font-semibold tabular-nums">
    <span>{time.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s*[AP]M$/i,'')}</span>
    <svg width="52" height="16" viewBox="0 0 52 16" fill="currentColor"><path d="M2 5.2a11.2 11.2 0 0 1 14 0L9 14Z"/><path d="M17 13.5 29 2v11.5Z"/><rect x="36" y="3.5" width="13" height="9" rx="1.5" fill="none" stroke="currentColor"/><rect x="38" y="5.5" width="9" height="5" rx=".5"/><path d="M51 6.5v3" stroke="currentColor" strokeLinecap="round"/></svg>
  </div>
}
function GestureBar() {
  return <div aria-hidden="true" className="grid h-6 shrink-0 place-items-center"><div className="h-1 w-[106px] rounded-full bg-[#aebbd0]"/></div>
}
function Dialog({ heading, children, onClose }: {heading:string;children:ReactNode;onClose:()=>void}) {
  const ref = useRef<HTMLDialogElement>(null)
  const title = useId()
  useEffect(() => { const el = ref.current; el?.showModal(); return () => el?.close() }, [])
  return <dialog ref={ref} aria-labelledby={title} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} className="fixed inset-x-0 top-auto bottom-0 mx-auto my-0 w-full max-w-[393px] rounded-t-[28px] border-t border-[#465874] bg-panel text-ink shadow-[0_-18px_70px_#030611aa] backdrop:bg-[#030611]/75 min-[440px]:bottom-[max(0px,calc((100dvh-852px)/2))]">
    <div className="mx-auto mt-3 h-1 w-8 rounded-full bg-[#65758e]" aria-hidden="true"/>
    <div className="max-h-[min(72dvh,620px)] overflow-y-auto overscroll-contain px-5 pt-2 pb-3">
      <div className="mb-3 flex items-center justify-between gap-2"><h2 id={title} className="font-display text-[25px] leading-tight font-bold tracking-tight">{heading}</h2><button autoFocus className={iconBtn} aria-label="Close sheet" onClick={onClose}><Icon name="close"/></button></div>{children}
    </div>
    <div className="pb-[env(safe-area-inset-bottom)]"><GestureBar/></div>
  </dialog>
}

export default function App() {
  const [page, setPage] = useState('Home')
  const [trail, setTrail] = useState<string[]>([])
  const [introStep, setIntroStep] = useState(0)
  const [command, setCommand] = useState('')
  const [active, setActive] = useState<{plan:Plan; command:string; start:number} | null>(null)
  const [step, setStep] = useState(0)
  const [approved, setApproved] = useState(false)
  const [tasks, setTasks] = useState(seed)
  const [task, setTask] = useState<Task | null>(null)
  const [agent, setAgent] = useState(0)
  const [setting, setSetting] = useState('Profile')
  const [memory, setMemory] = useState(initialMemory)
  const [memoryItem, setMemoryItem] = useState<(typeof initialMemory)[number] | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [name, setName] = useState('Alex Morgan')
  const [language, setLanguage] = useState('English')
  const [prefs, setPrefs] = useState({ spoken:false, announcements:false, voiceConfirm:false, alerts:true, motion:true })
  const [voice, setVoice] = useState<'idle'|'listening'|'processing'|'ready'>('idle')
  const [voiceDraft, setVoiceDraft] = useState('')
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState('')
  const [notifications, setNotifications] = useState(false)
  const [shortcuts, setShortcuts] = useState(false)
  const [unread, setUnread] = useState(true)
  const main = useRef<HTMLElement>(null)
  const commandInput = useRef<HTMLInputElement>(null)
  const date = new Date()
  const day = date.toLocaleDateString('en-US',{weekday:'long', month:'long',day:'numeric'})
  const greeting = date.getHours()<12 ? 'Good morning' : date.getHours()<18 ? 'Good afternoon' : 'Good evening'
  const initials = name.trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join('') || 'A'
  const navigate = (next:string, root = false) => { if(next===page)return; setTrail(root ? [] : [...trail,page]); setPage(next) }
  const back = () => { setPage(trail.at(-1) || 'Home'); setTrail(trail.slice(0,-1)) }
  const openCommand = (text = '') => { setCommand(text); navigate('Command'); if(page==='Command') commandInput.current?.focus() }
  const openVoice = () => { setVoice('idle'); setVoiceDraft(''); navigate('Voice') }
  const openSetting = (title:string) => { if(title==='Voice preferences'){openVoice();return} setSetting(title); navigate('Setting') }
  const startTour = () => { setIntroStep(0); navigate('Splash',true) }
  const endTour = () => navigate('Home',true)
  const toggle = (key:keyof typeof prefs) => setPrefs(p=>({...p,[key]:!p[key]}))

  useEffect(() => {
    main.current?.scrollTo(0,0)
    main.current?.focus({preventScroll:true})
  }, [page])
  useEffect(() => {
    if(page!=='Splash')return
    const t=window.setTimeout(()=>setPage('Intro'),1150)
    return ()=>window.clearTimeout(t)
  },[page])
  useEffect(() => {
    if(!toast)return
    const t=window.setTimeout(()=>setToast(''),3000)
    return ()=>window.clearTimeout(t)
  },[toast])
  useEffect(()=>{
    if(page!=='Voice' || (voice!=='listening' && voice!=='processing'))return
    const t=window.setTimeout(()=>{
      if(voice==='listening')setVoice('processing')
      else { setVoiceDraft(language==='English' ? suggestions[3] : language==='اردو' ? 'کل کا موسم بتائیں۔' : 'Kal ka mausam batao.');setVoice('ready') }
    },voice==='listening'?2200:750)
    return ()=>window.clearTimeout(t)
  },[voice,page,language])
  function submit(text:string) {
    if(!text.trim())return
    setCommand(text.trim()); setApproved(false); setStep(0)
    setActive({plan:planFor(text.trim()),command:text.trim(),start:Date.now()})
    navigate('Execution')
  }
  const review = page==='Execution' && !!active?.plan.critical && !active.plan.error && step===3 && !approved
  useEffect(()=>{
    if(page!=='Execution'||!active||review)return
    const t=window.setTimeout(()=>{
      const status = step===1 && active.plan.error ? 'Failed' : step===6 ? 'Verified' : null
      if(!status){setStep(step===2&&!active.plan.critical ? 4 : step+1);return}
      const item:Task = { id:active.start,title:active.plan.title,command:active.command,agent:active.plan.agent,date:Date.now(),status,detail:active.plan.error || active.plan.result,seconds:Math.max(1,Math.round((Date.now()-active.start)/1000)) }
      setTasks(old=>[item,...old]);setTask(item);setUnread(prefs.alerts);setPage('Result')
      if(prefs.spoken && 'speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(`${status==='Verified'?'Demo task verified.':'Task not completed.'} ${item.detail}`))
    }, step===0 ? 650 : 720)
    return ()=>window.clearTimeout(t)
  },[active,page,step,review,prefs.alerts,prefs.spoken])
  function cancelRun() {
    if(active){
      setTasks(old=>[{id:active.start,title:active.plan.title,command:active.command,agent:active.plan.agent,date:Date.now(),status:'Cancelled',detail:'The workflow was stopped without executing the action.',seconds:Math.round((Date.now()-active.start)/1000)},...old])
    }
    setActive(null);setPage('Command');setTrail(['Home']);setToast('Workflow cancelled. No action taken.')
  }
  function details(item:Task) { setTask(item);navigate('Details') }
  function composer(home=false) {
    return <form onSubmit={(event:FormEvent)=>{event.preventDefault();home ? openCommand(command) : submit(command)}} className="flex min-h-[60px] items-center gap-1 rounded-[22px] border border-[#304864] bg-[#101b2c] p-1 pl-3 shadow-[0_4px_24px_#00c8ff0c] focus-within:border-signal/70">
      {home ? <button type="button" onClick={()=>openCommand(command)} className="min-h-12 min-w-0 flex-1 px-1 text-left leading-tight text-[#b6c6dc]">Tell AXIS what you want to do...</button> :
        <input dir="auto" ref={commandInput} value={command} onChange={e=>setCommand(e.target.value)} enterKeyHint="send" aria-label="Your command" placeholder="Tell AXIS what you want to do..." className="min-h-12 min-w-0 flex-1 bg-transparent px-1 text-base text-ink placeholder:text-sm placeholder:text-muted focus-visible:outline-none"/>}
      <button type="button" aria-label="Open voice controls" className="grid size-12 shrink-0 place-items-center rounded-full text-[#98e8fc] active:bg-card" onClick={openVoice}><Icon name="mic" size={21}/></button>
      <button type="submit" aria-label={home?'Open AI Command':'Send command'} disabled={!home&&!command.trim()} className="grid size-12 shrink-0 place-items-center rounded-[17px] bg-signal text-base transition active:bg-[#8dedff] disabled:bg-line disabled:text-muted"><Icon name="up" size={22}/></button>
    </form>
  }
  function activityRows(items:Task[]) {
    return <div className={`${surface} divide-y divide-line overflow-hidden`}>{items.length ? items.map(item=>{
      const a=agents[item.agent]
      return <button key={item.id} onClick={()=>details(item)} className="flex w-full items-center gap-3 p-3 text-left transition active:bg-card"><TileIcon icon={item.agent===0?'alarm':a.icon} color={a.color}/><span className="min-w-0 flex-1"><span className="block wrap-break-word font-semibold">{item.title}</span><span className="mt-1 block text-sm text-muted">{a.name} Agent <span aria-hidden="true">·</span> {relative(item.date)}</span></span><Tag color={item.status==='Verified'?'#63efad':item.status==='Failed'?'#ff9cae':'#f3be79'}><Icon name={item.status==='Verified'?'check':'info'} size={13}/>{item.status}</Tag></button>
    }):<p className="p-5 text-muted">No tasks match your search.</p>}</div>
  }
  function relative(time:number) {
    const m=Math.max(0,Math.floor((Date.now()-time)/60_000))
    return m<1?'Just now':m<60?`${m} min ago`:m<1440?`${Math.floor(m/60)} hr ago`:new Date(time).toLocaleDateString(undefined,{month:'short',day:'numeric'})
  }
  function titleBlock(title:string, caption:string, icon:string) {
    return <div className="mb-5"><div className="mb-1.5 font-display font-semibold tracking-[.14em] text-signal uppercase">{icon}</div><h1 className="font-display text-3xl leading-tight font-bold tracking-[-.04em]">{title}</h1><p className="mt-2 leading-relaxed text-muted">{caption}</p></div>
  }
  function settingRows(rows:typeof settings[number][]) {
    return <div className={`${surface} divide-y divide-line overflow-hidden`}>{rows.map(([title,icon,desc])=><button key={title} onClick={()=>openSetting(title)} className="flex w-full items-center gap-3 p-3 text-left hover:bg-card"><TileIcon icon={icon} color="#85dfff"/><span className="flex-1"><span className="block font-semibold">{title}</span><span className="mt-0.5 block text-muted">{desc}</span></span><Icon name="chevron" size={17}/></button>)}</div>
  }
  function switchRow(label:string,desc:string,key:keyof typeof prefs) {
    return <button role="switch" aria-checked={prefs[key]} onClick={()=>toggle(key)} className="flex min-h-14 w-full items-center justify-between gap-3 rounded-xl p-3 text-left hover:bg-card"><span><span className="block font-semibold">{label}</span><span className="mt-1 block text-muted">{desc}</span></span><span className={`relative h-6 w-11 shrink-0 rounded-full border ${prefs[key]?'border-signal bg-signal/20':'border-[#52617a] bg-base'}`}><span className={`absolute top-[3px] size-4 rounded-full transition-all ${prefs[key]?'left-[23px] bg-signal':'left-[3px] bg-muted'}`}/></span></button>
  }
  function languagePicker() {
    return <label className="grid gap-2 font-semibold">Input language<select value={language} onChange={e=>{setLanguage(e.target.value);setVoice('idle');setVoiceDraft('')}} className={inputStyle}>{['English','اردو','Roman Urdu'].map(l=><option key={l}>{l}</option>)}</select></label>
  }
  const isIntro = page==='Splash'||page==='Intro'
  const mainNav = nav.some(([p])=>p===page)
  const steps = active ? ['Understanding request',active.plan.agent===1?'Identifying recipient':'Selecting agent',active.plan.agent===1&&!active.plan.title.startsWith('Outgoing')?'Preparing message':'Preparing action',...(active.plan.critical?['Waiting for confirmation']:[]),'Executing action','Verifying result','Reporting completion'] : []
  const stepIndex = active?.plan.critical || step<3 ? step : step-1
  return <div className="grid h-dvh place-items-center">
    <div className={`relative isolate flex h-full w-full max-w-[393px] min-w-0 flex-col overflow-hidden bg-base shadow-[0_0_100px_#051322] ring-1 ring-line/60 pt-[env(safe-area-inset-top)] min-[440px]:h-[min(100dvh,852px)] ${!prefs.motion?'[&_*]:!animate-none [&_*]:!transition-none':''}`}>
    <StatusBar/>
    {!isIntro && <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line/60 px-4">
      {mainNav ? <button className="inline-flex min-h-12 flex-1 items-center text-left" aria-label="AXIS home" onClick={()=>navigate('Home',true)}><Logo/></button> :
        <><button aria-label={page==='Execution'?'Cancel workflow':page==='Result'?'Back to home':'Back'} onClick={page==='Execution'?cancelRun:page==='Result'?()=>navigate('Home',true):back} className={`${iconBtn} -ml-2 text-ink`}><Icon name="back" size={22}/></button>
        <p className="min-w-0 flex-1 truncate font-display text-lg font-semibold">{page==='Execution'?'Workflow':page==='Result'?'Task result':page==='Setting'?'Settings':page==='Agent'?'AI agents':page==='Details'?'Activity':page}</p></>}
      {mainNav&&<><button aria-label="Notifications" className={`${iconBtn} relative`} onClick={()=>{setNotifications(true);setUnread(false)}}><Icon name="bell" size={21}/>{unread&&<span className="absolute top-2.5 right-3 size-1.5 rounded-full bg-signal shadow-[0_0_7px_#00d9ff]"/>}</button><button aria-label="Profile" onClick={()=>openSetting('Profile')} className="grid size-12 shrink-0 place-items-center rounded-full active:bg-elevated"><span className="grid size-9 place-items-center rounded-full border border-[#4b4f80] bg-[#272746] font-display font-bold text-[#e0d5ff]">{initials}</span></button></>}
    </header>}
    <main ref={main} tabIndex={-1} className={`min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain outline-none [scrollbar-width:thin] [scrollbar-color:#2d3c58_transparent] ${isIntro?'flex flex-col':'px-4 pt-4 pb-5'}`}>
      {page==='Home' && <div className="space-y-4">
        <div><div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1"><p className="font-display font-medium text-[#9bb7cb]">{day}</p><Tag color="#8debbb"><Dot/> Simulation mode</Tag></div><h1 className="font-display text-[31px] leading-[1.08] font-bold tracking-[-.045em] wrap-break-word">{greeting}, {name.trim().split(/\s+/)[0] || 'Alex'}<span className="text-signal">.</span></h1></div>
        <section className="relative isolate overflow-hidden rounded-[24px] border border-[#2c4369] bg-[#101a30] bg-[radial-gradient(ellipse_at_50%_38%,#202f61_0%,#131f3d_49%,#101a30_85%)] px-3 pb-4 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#7d9ded13_1px,transparent_1px),linear-gradient(90deg,#7d9ded13_1px,transparent_1px)] bg-size-[25px_25px] [mask-image:linear-gradient(180deg,black,transparent_88%)]"/>
          <div className="absolute top-3 left-3 z-10"><Tag color="#80efbe"><Dot/> Ready to assist</Tag></div>
          <div aria-hidden="true" className="absolute top-4 right-4 size-3 border-t border-r border-[#6d89b6]"/>
          <div className="relative mx-auto h-[157px] max-w-[312px]"><Orb className="absolute top-[55%] left-1/2 w-[min(91vw,310px)] -translate-x-1/2 -translate-y-1/2"/></div>
          <h2 className="font-display text-[24px] leading-tight font-bold tracking-[-.045em]">Your Intelligent <span className="text-[#8ee9ff]">Assistant</span></h2>
          <p className="mx-auto mt-1.5 max-w-[273px] leading-snug text-[#b7c7df]">Give AXIS a task. It plans, executes, and checks the result.</p>
        </section>
        {composer(true)}
        <button onClick={()=>setShortcuts(true)} aria-haspopup="dialog" className={`${surface} flex w-full items-center gap-3 px-3 py-2.5 text-left active:bg-card`}>
          <TileIcon icon="spark" color="#61ddff" size={42}/><span className="min-w-0 flex-1"><span className="block font-display text-[17px] leading-tight font-bold">Quick actions</span><span className="mt-0.5 block leading-snug text-muted">6 ready-to-run shortcuts</span></span><span className="pr-1 text-signal"><Icon name="chevron" size={18}/></span>
        </button>
        <Section title="AI agents" icon="layers" extra={<Tag color="#80efbe"><Dot/> 4 ready</Tag>}>
          <div className="space-y-2">{agents.map((a,i)=><button key={a.name} onClick={()=>{setAgent(i);navigate('Agent')}} style={{background:`linear-gradient(105deg,${a.color}12,transparent 72%),#101827`}} className={`${surface} flex min-h-[68px] w-full items-center gap-2.5 p-2.5 text-left transition active:border-signal/60`}>
            <TileIcon icon={a.icon} color={a.color} size={38}/><span className="min-w-0 flex-1"><span className="block font-display text-base leading-tight font-bold">{a.name} Agent</span><span className="mt-0.5 block leading-tight text-muted">{a.description}</span></span><Tag color={a.color}><Dot color={a.color}/> Ready</Tag><span className="hidden text-muted min-[365px]:block"><Icon name="chevron" size={14}/></span>
          </button>)}</div>
        </Section>
        <Section title="Recent activity" icon="activity" extra={<button onClick={()=>navigate('Activity',true)} className="inline-flex min-h-11 items-center gap-2 font-medium text-signal hover:text-ink">View all <Icon name="right" size={16}/></button>}>{activityRows(tasks.slice(0,3))}</Section>
      </div>}
      {page==='Command' && <>
        <div className={`${surface} mb-3 overflow-hidden bg-[radial-gradient(ellipse_at_50%_25%,#202957_0%,#101827_70%)] px-4 pt-2 pb-5 text-center`}><div className="mx-auto -mt-1 max-w-[270px]"><Orb/></div><div className="-mt-2"><Tag><Dot color="#00D9FF"/> “Hey AXIS” · Demo wake word</Tag></div><h1 className="mt-3 font-display text-[28px] leading-tight font-bold tracking-tight">What can I help you do?</h1><p className="mt-2 text-muted">Try a command to preview a plan. No real Android actions run.</p></div>
        <div className="mb-5">{composer()}</div>
        <Section title="Suggested commands" icon="spark"><div className={`${surface} mb-6 divide-y divide-line`}>{suggestions.map(s=><button key={s} onClick={()=>openCommand(s)} className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-2 text-left hover:text-signal">{s}<Icon name="right" size={16}/></button>)}</div></Section>
        <Section title="Recent commands" icon="activity">{activityRows(tasks.slice(0,3))}</Section>
      </>}
      {page==='Activity' && <>{titleBlock('Activity history','Review simulated workflows, their outcomes, and what AXIS verified.','WORKFLOW LOG')}<div className="mb-4 grid gap-2"><label className="relative"><span className="sr-only">Search tasks</span><span className="pointer-events-none absolute top-3.5 left-3 text-muted"><Icon name="search" size={18}/></span><input className={`${inputStyle} pl-10`} placeholder="Search tasks or agents" value={search} onChange={e=>setSearch(e.target.value)}/></label><label className="flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-line bg-panel px-3 text-muted"><span>Outcome</span><select className="min-h-12 rounded-xl bg-panel px-2 text-ink" value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Verified','Failed','Cancelled'].map(f=><option key={f}>{f}</option>)}</select></label></div>{activityRows(tasks.filter(t=>(filter==='All'||t.status===filter)&&`${t.title} ${t.command} ${agents[t.agent].name}`.toLowerCase().includes(search.toLowerCase())))}</>}
      {page==='Memory' && <>{titleBlock('AI Memory Center','Inspect the sample context AXIS can use. Changes last for this session only.','CONTEXT LIBRARY')}<div className={`${surface} divide-y divide-line`}>{memory.length ? memory.map(item=><button key={item.title} onClick={()=>{setDeleting(false);setMemoryItem(item)}} className="flex w-full items-center gap-3 p-3 text-left hover:bg-card"><TileIcon icon={item.icon} color="#ba98ff"/><span className="min-w-0 flex-1"><span className="block font-semibold">{item.title}</span><span className="mt-1 block text-muted">{item.label}</span></span><Icon name="chevron" size={17}/></button>):<p className="p-5 text-muted">There are no memory entries left in this session.</p>}</div></>}
      {page==='Agent' && <><div className={`${surface} mb-5 flex min-h-32 items-center justify-center gap-3`} style={{background:`radial-gradient(ellipse at center,${agents[agent].color}2c,transparent 80%),#101827`}}><TileIcon icon={agents[agent].icon} color={agents[agent].color} size={62}/><Tag color={agents[agent].color}><Dot color={agents[agent].color}/> Ready</Tag></div>{titleBlock(`${agents[agent].name} Agent`,agents[agent].detail,'SPECIALIZED AGENT')}<div className={`${surface} space-y-2 p-4`}><p className="font-semibold">{agents[agent].description}</p><p className="text-muted">Try: “{agents[agent].sample}”</p></div><button className={`${primary} mt-4 w-full`} onClick={()=>openCommand(agents[agent].sample)}>Try a command <Icon name="right" size={17}/></button></>}
      {page==='Execution' && active && <>{titleBlock('Execution plan','Follow the workflow from interpretation to verification.','AXIS ORCHESTRATION')}
        <div className={`${surface} mb-3 space-y-3 p-4`}><div className="flex flex-wrap items-center justify-between gap-2"><Tag color={agents[active.plan.agent].color}><Icon name={agents[active.plan.agent].icon} size={14}/>{agents[active.plan.agent].name} Agent</Tag><Tag color={review?'#f3be79':'#8cecff'}>{review?'Awaiting approval':'Processing'}</Tag></div><div><p className="font-semibold">Your command</p><p className="mt-1 wrap-break-word text-muted">“{active.command}”</p></div><div><p className="font-semibold">AXIS understanding</p><p className="mt-1 text-muted">{active.plan.understanding}</p></div></div>
        <div className={`${surface} p-4`}><div className="mb-2 flex justify-between font-semibold"><span>Workflow progress</span><span className="text-signal">{Math.round(stepIndex/steps.length*100)}%</span></div><progress aria-label="Workflow progress" max={steps.length} value={stepIndex} className="h-2 w-full overflow-hidden rounded-full bg-elevated [&::-webkit-progress-bar]:bg-elevated [&::-webkit-progress-value]:bg-signal [&::-moz-progress-bar]:bg-signal"/><ol className="mt-3">{steps.map((label,i)=>{
          const done=i<stepIndex,current=i===stepIndex
          return <li key={label} aria-current={current?'step':undefined} className="relative flex min-h-[45px] items-center gap-2.5">{i<steps.length-1&&<div className={`absolute top-1/2 left-[13px] h-full w-px ${done?'bg-mint/50':'bg-line'}`}/>}<span className={`relative grid size-7 shrink-0 place-items-center rounded-full border ${done?'border-mint/40 bg-[#14312c] text-mint':current?'border-signal bg-[#10354a] text-signal shadow-[0_0_14px_#00d9ff45]':'border-line bg-base text-muted'}`}>{done?<Icon name="check" size={15}/>:current?<Dot color={review?'#f3be79':'#00D9FF'}/>:<span className="text-xs">{i+1}</span>}</span><div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-2"><p className="font-medium">{label}</p><span className={current?'text-signal':'text-muted'}>{done?'Done':current?(review?'Approval required':'Processing'):'Pending'}</span></div></li>
        })}</ol></div>
      </>}
      {(page==='Result'||page==='Details') && task && <>{page==='Result' ? <div className={`${surface} mb-4 p-6 text-center`}><div className={`mx-auto mb-4 grid size-20 place-items-center rounded-full border ${task.status==='Verified'?'border-mint/40 bg-mint/10 text-mint shadow-[0_0_45px_#39f5a326]':'border-[#ff9cae]/40 bg-[#ff9cae]/10 text-[#ff9cae]'} motion-safe:animate-orb`}><Icon name={task.status==='Verified'?'check':'info'} size={38}/></div><h1 className="font-display text-3xl font-bold">{task.status==='Verified'?'Task completed successfully!':'Task could not be completed'}</h1><p className="mx-auto mt-2 max-w-md text-muted">{task.detail}</p></div> : titleBlock(task.title,'Inspect the recorded outcome of this simulated task.','TASK DETAILS')}
        <div className={`${surface} space-y-4 p-4`}><div className="flex flex-wrap gap-2"><Tag color={task.status==='Verified'?'#63efad':'#ffadba'}>{task.status}</Tag><Tag color={agents[task.agent].color}>{agents[task.agent].name} Agent</Tag></div><dl className="grid gap-3"><div><dt className="font-semibold">Execution time</dt><dd className="text-muted">{task.seconds}s · {new Date(task.date).toLocaleString()}</dd></div><div><dt className="font-semibold">Verification</dt><dd className="text-muted">{task.status==='Verified'?'Passed against sample data':'No verified result'}</dd></div></dl><div><p className="font-semibold">Original command</p><p className="wrap-break-word text-muted">{task.command}</p></div>{page==='Details'&&<div><p className="font-semibold">Outcome</p><p className="text-muted">{task.detail}</p></div>}</div>
        {page==='Result'&&<div className="mt-4 grid gap-2"><button className={primary} onClick={()=>openCommand()}>Execute another task</button><button className={secondary} onClick={()=>details(task)}>View details</button><button className={`${iconBtn} w-full`} onClick={()=>navigate('Home',true)}>Back to home</button></div>}
      </>}
      {page==='Voice' && <>{titleBlock('Voice & accessibility','Practice voice commands with a sample transcript. This demo does not record audio or listen for a wake word.','VOICE CONTROL')}<div className={`${surface} mb-4 p-5 text-center`}><div aria-hidden="true" className="mx-auto flex h-14 items-center justify-center gap-1">{[10,18,32,22,46,31,52,31,46,22,32,18,10].map((h,i)=><span key={i} className={`w-[3px] rounded-full ${voice==='listening'||voice==='processing'?'animate-wave bg-signal':'bg-[#52769a]'}`} style={{height:h,animationDelay:`${i*67}ms`}}/>)}</div><div aria-live="polite" className="my-3 font-display text-xl font-bold">{({idle:'Ready for voice input',listening:'Listening (demo)…',processing:'Processing sample speech…',ready:'Transcript ready'})[voice]}</div><button aria-label={voice==='listening'?'Stop listening': 'Start voice demo'} className="mx-auto grid size-[74px] place-items-center rounded-full border border-signal/70 bg-[#12334a] text-signal shadow-[0_0_22px_#00d9ff30] hover:bg-elevated" onClick={()=>setVoice(voice==='listening'?'processing':'listening')} disabled={voice==='processing'}><Icon name="mic" size={30}/></button><p className="mt-3 text-muted">Tap to start a sample voice interaction.</p>{voice==='ready'&&<div className="mt-4 grid gap-3 text-left"><label className="grid gap-2 font-semibold">{prefs.voiceConfirm?'Review transcript before proceeding':'Sample transcript'}<input value={voiceDraft} dir="auto" onChange={e=>setVoiceDraft(e.target.value)} className={inputStyle}/></label><button className={primary} disabled={!voiceDraft.trim()} onClick={()=>openCommand(voiceDraft)}>{prefs.voiceConfirm?'Confirm transcript':'Use transcript'}</button></div>}</div><div className={`${surface} mb-4 p-4`}>{languagePicker()}</div><div className={`${surface} divide-y divide-line`}>{switchRow('Spoken responses','Read simulated task outcomes aloud if your browser supports it.','spoken')}{switchRow('Incoming message announcements','Enable sample message announcements.','announcements')}{prefs.announcements&&<div className="p-3"><button className={secondary} onClick={()=>{const message='Sample incoming message from Ali: The project review is at 3 PM.';setToast(message);if('speechSynthesis' in window)window.speechSynthesis.speak(new SpeechSynthesisUtterance(message))}}>Preview announcement</button></div>}{switchRow('Voice confirmation','Review the transcript before opening Command. Critical actions still require a tap.','voiceConfirm')}</div></>}
      {page==='Settings' && <>{titleBlock('Settings','Personalize your AXIS demo and review its capabilities.','CONTROL CENTER')}{settingRows([...settings])}</>}
      {page==='Setting' && <>{titleBlock(setting,'These controls apply to this demo session only.','SETTINGS')}<div className={`${surface} p-4`}>
        {setting==='Profile'&&<label className="grid gap-2 font-semibold">Display name<input className={inputStyle} value={name} maxLength={32} onChange={e=>setName(e.target.value)}/></label>}
        {setting==='Language'&&languagePicker()}
        {setting==='Accessibility'&&<>{switchRow('Interface motion','Animate the orb and voice visualization. System reduced motion is always respected.','motion')}{switchRow('Voice confirmation','Review sample transcripts before continuing.','voiceConfirm')}<button onClick={openVoice} className={`${secondary} mt-3`}>Open voice controls</button></>}
        {setting==='Notifications'&&switchRow('Task alerts','Show an in-app indicator when a workflow finishes.','alerts')}
        {setting==='Connected services'&&<ul className="divide-y divide-line">{['WhatsApp','Gmail','Google Drive','Calendar','AXIS WebView'].map(s=><li key={s} className="flex flex-wrap items-center justify-between gap-2 py-3"><span>{s}</span><Tag>Demo only</Tag></li>)}</ul>}
        {setting==='Permissions'&&<ul className="space-y-3 text-muted"><li><strong className="text-ink">Microphone:</strong> A future Android build would request microphone access for voice input. This demo does not capture audio.</li><li><strong className="text-ink">Accessibility:</strong> A native build would need explicit permission for supported app interactions.</li><li><strong className="text-ink">Calls:</strong> Outgoing calls are simulated. Answering or rejecting incoming calls depends on device and OS support.</li></ul>}
        {setting==='Privacy and security'&&<div className="space-y-3 text-muted"><p>Critical actions cannot proceed until you approve the review screen. Verification checks the demo result, not an external app.</p><p>Commands, preferences and memory changes live only in this browser session’s app state and reset on reload. AXIS does not access real contacts, messages, or accounts.</p><p>Payments, banking, passwords and OTP operations are out of scope.</p></div>}
        {setting==='About AXIS'&&<div className="space-y-4"><Logo/><p className="font-semibold">Android Task Execution through Intelligent Services</p><p className="text-muted">The proposed Android architecture uses a configurable cloud-hosted LLM for the AI Brain and LangGraph for orchestration, with no offline LLM. This prototype simulates the workflow locally and does not connect to those services.</p><button className={primary} onClick={startTour}>Replay splash & onboarding</button></div>}
      </div></>}
      {isIntro&&<div className="my-auto flex w-full shrink-0 flex-col items-center px-5 py-6 text-center"><Logo/><div className="w-full max-w-[300px]"><Orb/></div>{page==='Splash'?<><h1 className="font-display text-2xl font-bold">Android Task Execution through Intelligent Services</h1><div role="status" className="mt-5 flex items-center gap-2 text-signal"><Dot color="#00d9ff"/> Initializing AXIS</div></>:<><Tag><Icon name={intro[introStep][2]} size={15}/> Step {introStep+1} of 3</Tag><h1 className="mt-3 font-display text-3xl font-bold">{intro[introStep][0]}</h1><p className="mt-3 text-muted">{intro[introStep][1]}</p>{introStep===1&&<div className="mt-4 flex flex-wrap justify-center gap-2">{agents.map(a=><Tag key={a.name} color={a.color}><Icon name={a.icon} size={14}/>{a.name}</Tag>)}</div>}<div className="mt-6 grid w-full gap-2"><button className={primary} onClick={()=>introStep===2?endTour():setIntroStep(introStep+1)}>{introStep===2?'Get started':'Continue'}<Icon name="right" size={17}/></button><button className={secondary} onClick={endTour}>Skip</button></div></>}</div>}
    </main>
    <div className={`shrink-0 pb-[env(safe-area-inset-bottom)] ${!isIntro&&page!=='Execution'?'border-t border-line bg-[#101827]':'bg-base'}`}>
      {!isIntro&&page!=='Execution'&&<nav aria-label="Primary navigation" className="grid h-[65px] grid-cols-5 items-center px-1">{nav.map(([label,icon])=>label==='Command'?<button key={label} aria-label="AI command" aria-current={page==='Command'?'page':undefined} onClick={()=>openCommand()} className="mx-auto grid size-[52px] place-items-center rounded-[19px] bg-signal text-[#061624] shadow-[0_0_22px_#00d9ff45] active:bg-[#8dedff] aria-[current=page]:ring-2 aria-[current=page]:ring-signal/55 aria-[current=page]:ring-offset-2 aria-[current=page]:ring-offset-panel"><Icon name={icon} size={24}/></button>:<button key={label} aria-current={page===label?'page':undefined} onClick={()=>navigate(label,true)} className={`flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl font-medium active:bg-elevated ${page===label?'text-signal':'text-muted'}`}><span className={`grid h-7 w-[min(54px,100%)] place-items-center rounded-full ${page===label?'bg-[#153448]':''}`}><Icon name={icon} size={20}/></span><span>{label}</span></button>)}</nav>}
      <GestureBar/>
    </div>
    {shortcuts&&<Dialog heading="Quick actions" onClose={()=>setShortcuts(false)}><p className="mb-3 text-muted">Choose a shortcut to prepare a command.</p><div className="divide-y divide-line">{quick.map(([label,icon,text,a])=><button key={label} onClick={()=>{setShortcuts(false);openCommand(text)}} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-1 py-1.5 text-left active:bg-elevated"><TileIcon icon={icon} color={agents[a].color} size={36}/><span className="flex-1 font-semibold">{label}</span><Icon name="chevron" size={17}/></button>)}</div></Dialog>}
    {review&&active&&<Dialog heading={active.plan.message?'Review before sending':'Review before continuing'} onClose={cancelRun}><div className="mb-3 flex items-center gap-2 text-[#f3be79]"><Icon name="shield" size={20}/> Explicit approval required</div><p className="mb-4 text-muted">This is a simulated action. Nothing runs until you approve.</p><dl className="mb-4 space-y-3 rounded-2xl border border-line bg-base p-4">{active.plan.recipient&&<div><dt className="text-muted">Recipient</dt><dd className="wrap-break-word font-semibold">{active.plan.recipient}</dd></div>}{active.plan.app&&<div><dt className="text-muted">Application</dt><dd className="font-semibold">{active.plan.app}</dd></div>}<div><dt className="text-muted">{active.plan.message?'Message':'Action'}</dt><dd className="wrap-break-word font-semibold">{active.plan.message||active.command}</dd></div></dl><div className="grid gap-2"><button className={primary} onClick={()=>{setApproved(true);setStep(4)}}><Icon name="check" size={18}/>{active.plan.message?'Confirm & send':'Confirm action'}</button><button className={secondary} onClick={cancelRun}>Cancel</button></div></Dialog>}
    {memoryItem&&<Dialog heading={deleting?'Delete memory?':memoryItem.title} onClose={()=>setMemoryItem(null)}><p className="mb-4 text-muted">{deleting?`Remove “${memoryItem.title}” from this session’s memory?`:memoryItem.text}</p><div className="flex gap-2"><button className={secondary} onClick={()=>deleting?setDeleting(false):setMemoryItem(null)}>{deleting?'Cancel':'Done'}</button><button className={`${secondary} text-[#ffadba]`} onClick={()=>{if(!deleting){setDeleting(true);return}setMemory(old=>old.filter(item=>item.title!==memoryItem.title));setMemoryItem(null);setToast('Memory entry deleted.')}}><Icon name="trash" size={17}/>{deleting?'Delete entry':'Delete'}</button></div></Dialog>}
    {notifications&&<Dialog heading="Notifications" onClose={()=>setNotifications(false)}><p className="mb-3 text-muted">{prefs.alerts?'Latest simulated workflow updates.':'New task indicators are disabled in Settings.'}</p>{tasks.slice(0,3).map(t=><button key={t.id} onClick={()=>{setNotifications(false);details(t)}} className="flex min-h-12 w-full items-center justify-between gap-2 border-t border-line py-2 text-left hover:text-signal"><span>{t.title}</span><span className="text-muted">{t.status}</span></button>)}</Dialog>}
    {toast&&<div role="status" className="pointer-events-none absolute right-4 bottom-[calc(96px+env(safe-area-inset-bottom))] left-4 z-40 rounded-2xl border border-signal/40 bg-elevated p-3 text-center shadow-xl">{toast}</div>}
    </div>
  </div>
}
