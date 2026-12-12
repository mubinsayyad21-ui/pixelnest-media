import { useState } from 'react';
import { Instagram, Sparkles, CalendarDays, Copy, Check, Plus, Trash2, TrendingUp, Lightbulb, Menu, X, ExternalLink } from 'lucide-react';
import './styles.css';

const ideas = [
  { day: 'MON', type: 'Reel', topic: '3 mistakes your customers should avoid', goal: 'Reach' },
  { day: 'TUE', type: 'Story', topic: 'Poll: Which option do you prefer?', goal: 'Engagement' },
  { day: 'WED', type: 'Carousel', topic: 'A simple 5-step helpful guide', goal: 'Saves' },
  { day: 'THU', type: 'Reel', topic: 'Behind the scenes of your work', goal: 'Trust' },
  { day: 'FRI', type: 'Story', topic: 'Answer a customer question', goal: 'Replies' },
  { day: 'SAT', type: 'Carousel', topic: 'Before and after / results / showcase', goal: 'Shares' },
  { day: 'SUN', type: 'Reel', topic: 'Your best tip of the week', goal: 'Reach' }
];

function App() {
  const [business, setBusiness] = useState(() => localStorage.getItem('pn-business') || '');
  const [topic, setTopic] = useState('');
  const [format, setFormat] = useState('Reel');
  const [tone, setTone] = useState('Friendly');
  const [draft, setDraft] = useState('');
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('pn-drafts') || '[]'); } catch { return []; } });
  const [done, setDone] = useState(() => { try { return JSON.parse(localStorage.getItem('pn-checks') || '[]'); } catch { return []; } });
  const [tab, setTab] = useState('Create');

  function createContent() {
    const brand = business.trim() || 'your business';
    const subject = topic.trim() || 'what makes your business special';
    const hooks = ['Stop scrolling! Here is something you should know about', 'Most people miss this about', 'Want a simple way to improve? Start with', '3 things every customer should know about'];
    const hook = hooks[(subject.length + brand.length) % hooks.length];
    const caption = format === 'Reel'
      ? `🎬 REEL SCRIPT\n\nHOOK (first 2 seconds): ${hook} ${subject}.\n\nMAIN: Show the product, process or result. Explain one useful point about ${subject} in simple words. Keep each shot short and clear.\n\nENDING: “Follow ${brand} for more useful tips.”\n\nCAPTION\n${subject} made simple. ✨\nSave this for later and share it with someone who needs it.\n\nDM us to know more.\n\n#${brand.replace(/[^a-z0-9]/gi, '')} #SmallBusiness #IndiaBusiness #ReelsIndia #UsefulTips`
      : `✨ ${subject}\n\nAt ${brand}, we believe in keeping things ${tone.toLowerCase()} and useful. Here is something worth knowing: share one clear benefit, tip or detail your audience can use today.\n\n💬 What do you think? Tell us in the comments.\n📌 Save this post for later.\n\nDM us to know more.\n\n#${brand.replace(/[^a-z0-9]/gi, '')} #SmallBusiness #IndiaBusiness #ExplorePage #InstagramGrowth`;
    setDraft(caption);
  }

  function saveDraft() {
    if (!draft) return;
    const next = [{ id: Date.now(), format, topic: topic || 'Content idea', text: draft }, ...saved];
    setSaved(next); localStorage.setItem('pn-drafts', JSON.stringify(next));
  }

  function copyDraft() { navigator.clipboard?.writeText(draft); }
  function toggleCheck(item) {
    const next = done.includes(item) ? done.filter(x => x !== item) : [...done, item];
    setDone(next); localStorage.setItem('pn-checks', JSON.stringify(next));
  }

  return <div className="shell">
    <header className="top"><div className="brand"><div className="logo">P.</div><div><b>PixelNest Media</b><small>INSTAGRAM GROWTH DESK</small></div></div><a className="insta-link" href="https://www.instagram.com/pixelnest.in/" target="_blank" rel="noreferrer"><Instagram size={16}/> @pixelnest.in <ExternalLink size={13}/></a></header>
    <main>
      <section className="hero"><div className="eyebrow"><Sparkles size={14}/> YOUR SIMPLE CONTENT PARTNER</div><h1>Post with purpose.<br/><span>Grow with consistency.</span></h1><p>Plan better content, write stronger captions and build a habit your audience can recognise.</p><div className="hero-note"><span className="pulse"/> Your content workspace is ready</div></section>
      <nav className="tabs">{['Create','Weekly plan','Saved drafts','Grow reach'].map(x => <button className={tab===x?'active':''} onClick={()=>setTab(x)} key={x}>{x}</button>)}</nav>
      {tab === 'Create' && <section className="grid"><div className="panel"><div className="panel-title"><div><span className="num">01</span><h2>Create content</h2></div><Sparkles/></div><label>Business / niche (optional)</label><input value={business} onChange={e=>{setBusiness(e.target.value);localStorage.setItem('pn-business',e.target.value);}} placeholder="e.g. Clothing store, cafe, salon"/><label>What do you want to post about?</label><textarea rows="3" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g. New summer collection, customer review, helpful tip..."/><div className="fields"><div><label>Content type</label><select value={format} onChange={e=>setFormat(e.target.value)}><option>Reel</option><option>Carousel</option><option>Story</option></select></div><div><label>Writing tone</label><select value={tone} onChange={e=>setTone(e.target.value)}><option>Friendly</option><option>Professional</option><option>Premium</option><option>Playful</option></select></div></div><button className="primary" onClick={createContent}><Sparkles size={16}/> Generate content draft</button><p className="hint">Creates an editable starter draft. Review facts, visuals and hashtags before posting.</p></div>
      <div className="panel output"><div className="panel-title"><div><span className="num">02</span><h2>Your draft</h2></div><span className="tag">PREVIEW</span></div>{draft ? <><pre>{draft}</pre><div className="actions"><button className="secondary" onClick={copyDraft}><Copy size={15}/> Copy</button><button className="primary" onClick={saveDraft}><Check size={15}/> Save draft</button></div></> : <div className="empty"><div className="spark"><Sparkles/></div><b>Your next post starts here.</b><p>Enter a topic and tap generate. Your caption or Reel script will appear here.</p></div>}</div></section>}
      {tab === 'Weekly plan' && <section className="panel"><div className="panel-title"><div><span className="num">7 DAYS</span><h2>Simple weekly posting plan</h2></div><CalendarDays/></div><p className="sub">A starter rhythm. Adjust it to what your audience responds to.</p><div className="week">{ideas.map(x=><article className="day" key={x.day}><b>{x.day}</b><span className="tag">{x.type}</span><p>{x.topic}</p><small>Goal: {x.goal}</small></article>)}</div></section>}
      {tab === 'Saved drafts' && <section className="panel"><div className="panel-title"><div><span className="num">{saved.length} SAVED</span><h2>Your content drafts</h2></div></div>{saved.length ? saved.map(x=><article className="saved" key={x.id}><div><b>{x.format} · {x.topic}</b><pre>{x.text}</pre></div><button className="icon" onClick={()=>{const n=saved.filter(d=>d.id!==x.id);setSaved(n);localStorage.setItem('pn-drafts',JSON.stringify(n));}}><Trash2 size={16}/></button></article>) : <div className="empty"><b>No drafts saved yet.</b><p>Create a caption or Reel script and save it here.</p></div>}</section>}
      {tab === 'Grow reach' && <section className="grid"><div className="panel"><div className="panel-title"><div><span className="num">DAILY HABIT</span><h2>Reach checklist</h2></div><TrendingUp/></div><p className="sub">Tick these off consistently. Progress is not a guarantee of growth.</p>{['Use a clear hook in the first 2 seconds','Make one useful point per post','Use original photos or video from your business','Add readable on-screen text and captions','Reply to genuine comments and DMs','Share each new post to your Story','Check Insights weekly: reach, watch time, saves and shares'].map(x=><label className="check" key={x}><input type="checkbox" checked={done.includes(x)} onChange={()=>toggleCheck(x)}/><span>{x}</span></label>)}<div className="progress"><span style={{width:(done.length/7*100)+'%'}}/></div><small>{done.length} of 7 habits completed</small></div><div className="panel tips"><div className="panel-title"><div><span className="num">IMPORTANT</span><h2>What actually helps</h2></div><Lightbulb/></div><ul><li>Make content for one specific audience.</li><li>Show real products, work, people or results.</li><li>Test different hooks and formats; repeat what works.</li><li>Use Instagram Insights to learn what gets watched, saved and shared.</li><li>Avoid bought followers, spam comments and fake engagement.</li></ul></div></section>}
      <footer><span>© 2026 PixelNest Media</span><span>Simple tools. Consistent content.</span></footer>
    </main>
  </div>;
}
export default App;
