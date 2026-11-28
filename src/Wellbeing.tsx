import { useState } from 'react'
import { ArrowUpRight, Sprout } from 'lucide-react'
import Panel from './Panel'
const TIPS = [
  ['A small hello goes a long way', 'Send a voice note to someone you trust. Ask about one small thing in their day. Connection can support a sense of belonging.'],
  ['Give your day a change of scene', 'Try a few comfortable minutes of movement, adapted to your body. Notice how you feel afterwards; there is no target to hit.'],
  ['Let curiosity lead for a minute', 'Learn one small thing you have wondered about. Practising a skill can build confidence and a sense of purpose.'],
  ['Make kindness manageable', 'Offer a specific thank-you or a small practical help, within your energy and limits. Giving can strengthen connection.'],
  ['Come back to what is here', 'Feel the support beneath your feet or seat. Notice three things you can see and one sound. Let difficult feelings be present without having to fix them.'],
  ['Talk to yourself like a friend', 'If today is hard, try a kind, realistic sentence: “This is difficult, and I can take one small step.” You do not have to force a good mood.'],
  ['Choose one thing that matters', 'Name a value you care about, such as care or curiosity. Choose one small action today that fits it, even if your mood is mixed.'],
]
export default function Wellbeing({ now }: { now: Date }) {
  const [open, setOpen] = useState(false)
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
  const tip = TIPS[day % TIPS.length]
  return <><button type="button" className="wellbeing-preview" onClick={() => setOpen(true)} aria-haspopup="dialog"><Sprout size={18} /><span>{tip[0]}</span><ArrowUpRight size={16} /></button>{open && <Panel title="A little practice for today" onClose={() => setOpen(false)}><article className="story-reading"><h3>{tip[0]}</h3><p>{tip[1]}</p><p>Wellbeing grows through small habits. No technique promises happiness every day, and every feeling belongs here.</p><div className="source-links"><a href="https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing/" target="_blank" rel="noreferrer">NHS · Five steps to wellbeing</a><a href="https://www.who.int/publications/i/item/9789240003927" target="_blank" rel="noreferrer">WHO · Doing what matters</a></div></article></Panel>}</>
}
