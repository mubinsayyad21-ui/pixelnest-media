import { useMemo, useState } from 'react';
import {
  LayoutDashboard, Users, Target, CalendarDays, Sparkles, Settings,
  Search, Plus, Bell, Menu, X, ArrowUpRight, TrendingUp, Wallet,
  Instagram, MessageCircle, Copy, Check, Trash2, ChevronDown,
  FileText, Send, Eye, MoreHorizontal, Zap, CircleHelp
} from 'lucide-react';

const initialClients = [
  { id: 1, name: 'Aarav Boutique', niche: 'Fashion & Apparel', contact: 'WhatsApp lead', plan: 'Growth', status: 'Active', value: 12000, initials: 'AB', color: 'violet' },
  { id: 2, name: 'Bloom Dental Care', niche: 'Healthcare', contact: 'WhatsApp lead', plan: 'Starter', status: 'Lead', value: 6000, initials: 'BD', color: 'green' },
  { id: 3, name: 'The Daily Grind', niche: 'Cafe & Restaurant', contact: 'Instagram', plan: 'Pro', status: 'Proposal', value: 18000, initials: 'DG', color: 'orange' }
];

const nav = [
  { label: 'Workspace', items: [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }, { id: 'clients', label: 'Clients & CRM', icon: Users }, { id: 'leads', label: 'Lead pipeline', icon: Target }, { id: 'planner', label: 'Content planner', icon: CalendarDays }] },
  { label: 'Studio', items: [{ id: 'creator', label: 'AI content studio', icon: Sparkles }, { id: 'campaigns', label: 'Campaigns', icon: Instagram }] }
];

const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function App() {
  const [page, setPage] = useState('overview');
  const [clients, setClients] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pixelnest-clients')) || initialClients; } catch { return initialClients; }
  });
  const [posts, setPosts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pixelnest-posts')) || []; } catch { return []; }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState('');
  const [draft, setDraft] = useState({ name: '', niche: '', contact: 'WhatsApp lead', plan: 'Starter', status: 'Lead', value: '5000' });
  const [prompt, setPrompt] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState('Friendly');
  const [generated, setGenerated] = useState('');
  const [tab, setTab] = useState('All');

  const saveClients = next => { setClients(next); localStorage.setItem('pixelnest-clients', JSON.stringify(next)); };
  const savePosts = next => { setPosts(next); localStorage.setItem('pixelnest-posts', JSON.stringify(next)); };
  const notify = message => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  const filtered = useMemo(() => clients.filter(c => (tab === 'All' || c.status === tab) && (c.name + c.niche + c.contact).toLowerCase().includes(search.toLowerCase())), [clients, tab, search]);
  const activeValue = clients.filter(c => c.status === 'Active').reduce((s, c) => s + Number(c.value || 0), 0);
  const pipeline = clients.filter(c => c.status !== 'Active').reduce((s, c) => s + Number(c.value || 0), 0);

  function addClient(e) {
    e.preventDefault();
    if (!draft.name.trim()) return;
    saveClients([{ ...draft, id: Date.now(), value: Number(draft.value) || 0, initials: draft.name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(), color: 'violet' }, ...clients]);
    setDraft({ name: '', niche: '', contact: 'WhatsApp lead', plan: 'Starter', status: 'Lead', value: '5000' });
    setShowAdd(false); notify('Client added to your CRM');
  }

  function generateContent() {
    const subject = prompt.trim() || 'your brand';
    const copy = `✨ Make your next scroll stop with ${subject}.

At ${subject}, we believe great experiences deserve to be seen. Discover what makes us different and let us help you make your day a little better.

📩 Send us a DM to know more.
#${subject.replace(/[^a-z0-9]/gi, '')} #LocalBusiness #DiscoverMore #PixelNestMedia`;
    setGenerated(copy);
  }

  const title = ({ overview: 'Overview', clients: 'Clients & CRM', leads: 'Lead pipeline', planner: 'Content planner', creator: 'AI content studio', campaigns: 'Campaigns' })[page] || 'Overview';

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand"><div className="brand-mark">P<span>.</span></div><div><strong>pixelnest</strong><small>MEDIA WORKSPACE</small></div><button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-chip"><div className="workspace-avatar">PN</div><div><b>PixelNest Media</b><small>Agency workspace</small></div><ChevronDown size={15}/></div>
      {nav.map(group => <div className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(item => <button key={item.id} className={`nav-item ${page === item.id ? 'selected' : ''}`} onClick={() => { setPage(item.id); setMobileOpen(false); }}><item.icon size={18}/><span>{item.label}</span>{item.id === 'creator' && <span className="new-pill">NEW</span>}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Your agency command centre, all in one place.</p><a href="https://github.com/mubinsayyad21-ui/pixelnest-media" target="_blank" rel="noreferrer">View project <ArrowUpRight size={13}/></a></div><button className="nav-item" onClick={() => notify('Settings will be added in the next release')}><Settings size={18}/>Settings</button><div className="profile"><div className="profile-avatar">PN</div><div><b>PixelNest Admin</b><small>Workspace owner</small></div><MoreHorizontal size={18}/></div></div>
    </aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><span className="crumb">Workspace</span><span className="slash">/</span><b>{title}</b></div><div className="top-actions"><div className="status-indicator"><span/> All systems ready</div><button className="icon-btn notification" onClick={() => notify('You are all caught up')}><Bell size={18}/><i/></button><div className="top-avatar">PN</div></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">SATURDAY, 12 DECEMBER 2026</div><h1>{page === 'overview' ? 'Good afternoon.' : title}<span className="heading-dot">.</span></h1><p>{page === 'overview' ? 'Here’s what’s happening across your agency today.' : 'Manage your agency workflow from one simple workspace.'}</p></div>{page === 'clients' || page === 'leads' ? <button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Add client</button> : null}</div>

        {page === 'overview' && <>
          <div className="welcome-banner"><div className="banner-orb orb-one"/><div className="banner-orb orb-two"/><div className="banner-copy"><span className="banner-tag"><Sparkles size={13}/> YOUR AGENCY, IN FOCUS</span><h2>Build something<br/>remarkable.</h2><p>One workspace to turn ideas into client growth.</p><button onClick={() => setPage('creator')}>Open content studio <ArrowUpRight size={15}/></button></div><div className="banner-art"><div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-core"><span>P</span><i>✳</i></div><div className="float-card float-one"><Instagram size={17}/><span>Social presence</span><b>✦</b></div><div className="float-card float-two"><TrendingUp size={17}/><span>Brand growth</span><b>↗</b></div></div></div>
          <div className="section-head"><div><h2>Agency snapshot</h2><p>Your business at a glance</p></div><span className="muted-label">LIVE WORKSPACE DATA</span></div>
          <div className="stats-grid"><Stat icon={Users} label="Total clients" value={clients.length} note="Across all stages" accent="purple"/><Stat icon={Wallet} label="Active monthly value" value={money(activeValue)} note="Based on active client plans" accent="green"/><Stat icon={Target} label="Pipeline value" value={money(pipeline)} note="Leads and proposals" accent="orange"/><Stat icon={FileText} label="Content drafts" value={posts.length} note="Saved in your planner" accent="blue"/></div>
          <div className="dashboard-grid"><section className="panel"><div className="panel-head"><div><h3>Recent clients</h3><p>Keep track of your relationships</p></div><button className="text-btn" onClick={() => setPage('clients')}>View all <ArrowUpRight size={14}/></button></div><ClientRows clients={clients.slice(0, 4)}/></section><section className="panel quick-panel"><div className="panel-head"><div><h3>Quick actions</h3><p>Move your agency forward</p></div><Zap size={18} className="quick-zap"/></div><button className="quick-action" onClick={() => setShowAdd(true)}><span className="quick-icon purple-bg"><Plus size={17}/></span><span><b>Add a new client</b><small>Build your client list</small></span><ArrowUpRight size={15}/></button><button className="quick-action" onClick={() => setPage('creator')}><span className="quick-icon orange-bg"><Sparkles size={17}/></span><span><b>Create social content</b><small>Draft your next post</small></span><ArrowUpRight size={15}/></button><button className="quick-action" onClick={() => setPage('planner')}><span className="quick-icon blue-bg"><CalendarDays size={17}/></span><span><b>Plan a campaign</b><small>Organise upcoming content</small></span><ArrowUpRight size={15}/></button></section></div>
        </>}

        {(page === 'clients' || page === 'leads') && <section className="panel table-panel"><div className="toolbar"><div className="tabs">{(page === 'leads' ? ['All', 'Lead', 'Proposal', 'Active'] : ['All', 'Active', 'Lead', 'Proposal']).map(t => <button key={t} className={tab === t ? 'tab active-tab' : 'tab'} onClick={() => setTab(t)}>{t}</button>)}</div><div className="table-tools"><div className="search-box"><Search size={16}/><input placeholder="Search clients..." value={search} onChange={e => setSearch(e.target.value)}/></div><button className="primary-btn compact" onClick={() => setShowAdd(true)}><Plus size={16}/> Add client</button></div></div><div className="table-wrap"><table><thead><tr><th>CLIENT</th><th>INDUSTRY</th><th>PLAN</th><th>MONTHLY VALUE</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(c => <tr key={c.id}><td><div className="client-cell"><Avatar client={c}/><div><b>{c.name}</b><small>{c.contact}</small></div></div></td><td>{c.niche || '—'}</td><td><span className="plan-pill">{c.plan}</span></td><td className="value-cell">{money(c.value)}</td><td><Status status={c.status}/></td><td><button className="row-delete" title="Delete client" onClick={() => saveClients(clients.filter(x => x.id !== c.id))}><Trash2 size={15}/></button></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state">No clients found. Add your first client to get started.</div>}</div></section>}

        {page === 'creator' && <div className="creator-grid"><section className="panel creator-form"><div className="panel-head"><div><h3><Sparkles size={17}/> Content generator</h3><p>Draft a social caption for your next post.</p></div><span className="beta-pill">BETA</span></div><label>What is this post about?</label><textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="e.g. A new collection launch for a local clothing boutique..." rows={4}/><div className="form-row"><div><label>Platform</label><select value={platform} onChange={e => setPlatform(e.target.value)}><option>Instagram</option><option>Facebook</option><option>LinkedIn</option></select></div><div><label>Tone of voice</label><select value={tone} onChange={e => setTone(e.target.value)}><option>Friendly</option><option>Professional</option><option>Playful</option><option>Premium</option></select></div></div><button className="primary-btn generate-btn" onClick={generateContent}><Sparkles size={16}/> Generate caption</button><p className="fine-print">Starter template generator · No external AI API connected yet.</p></section><section className="panel output-panel"><div className="panel-head"><div><h3>Caption preview</h3><p>Your draft will appear here</p></div><span className="platform-chip"><Instagram size={14}/>{platform}</span></div>{generated ? <><div className="caption-output">{generated}</div><div className="output-actions"><button className="secondary-btn" onClick={() => { navigator.clipboard?.writeText(generated); notify('Caption copied'); }}><Copy size={15}/> Copy caption</button><button className="primary-btn" onClick={() => { savePosts([{ id: Date.now(), platform, text: generated, date: new Date().toISOString() }, ...posts]); notify('Draft saved to content planner'); }}><Check size={15}/> Save draft</button></div></> : <div className="empty-preview"><div className="preview-icon"><Sparkles size={23}/></div><b>Good ideas start here.</b><p>Describe your post and generate a caption to see your first draft.</p></div>}</section></div>}

        {page === 'planner' && <section className="panel"><div className="panel-head"><div><h3>Content drafts</h3><p>Saved captions and ideas for your social channels.</p></div><button className="primary-btn compact" onClick={() => setPage('creator')}><Plus size={16}/> Create draft</button></div>{posts.length ? <div className="draft-list">{posts.map(p => <div className="draft-item" key={p.id}><div className="draft-icon"><Instagram size={18}/></div><div className="draft-text"><b>{p.platform} caption</b><p>{p.text}</p><small>{new Date(p.date).toLocaleString('en-IN')}</small></div><button className="row-delete" onClick={() => savePosts(posts.filter(x => x.id !== p.id))}><Trash2 size={15}/></button></div>)}</div> : <div className="empty-state roomy"><div className="preview-icon"><CalendarDays size={23}/></div><b>Your content calendar is ready.</b><p>Generate and save your first caption to start organising content.</p><button className="primary-btn" onClick={() => setPage('creator')}><Sparkles size={16}/> Create first draft</button></div>}</section>}

        {page === 'campaigns' && <section className="panel empty-state roomy"><div className="preview-icon"><Instagram size={23}/></div><b>Campaign management is coming next.</b><p>Plan and track campaigns here. Instagram publishing and insights require an approved Meta integration.</p><button className="secondary-btn" onClick={() => setPage('creator')}>Create a content draft</button></section>}
      </div>
      <footer className="footer"><span>© 2026 PixelNest Media</span><span>Built for focused growth <span className="footer-star">✳</span></span></footer>
    </main>

    {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><form className="modal" onSubmit={addClient} onClick={e => e.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">CLIENT MANAGEMENT</span><h2>Add a client</h2></div><button type="button" className="icon-btn" onClick={() => setShowAdd(false)}><X size={19}/></button></div><label>Business name *</label><input required autoFocus value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. The Modern Studio"/><label>Industry</label><input value={draft.niche} onChange={e => setDraft({ ...draft, niche: e.target.value })} placeholder="e.g. Fashion, food, healthcare"/><div className="form-row"><div><label>Service plan</label><select value={draft.plan} onChange={e => setDraft({ ...draft, plan: e.target.value })}><option>Starter</option><option>Growth</option><option>Pro</option><option>Custom</option></select></div><div><label>Monthly value (₹)</label><input type="number" min="0" value={draft.value} onChange={e => setDraft({ ...draft, value: e.target.value })}/></div></div><div className="form-row"><div><label>Stage</label><select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}><option>Lead</option><option>Proposal</option><option>Active</option></select></div><div><label>Source</label><select value={draft.contact} onChange={e => setDraft({ ...draft, contact: e.target.value })}><option>WhatsApp lead</option><option>Instagram</option><option>Referral</option><option>Website</option></select></div></div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save client</button></div></form></div>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}

function Stat({ icon: Icon, label, value, note, accent }) { return <div className="stat-card"><div className={`stat-icon ${accent}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>; }
function Avatar({ client }) { return <div className={`client-avatar ${client.color || 'violet'}`}>{client.initials}</div>; }
function Status({ status }) { return <span className={`status-pill ${status.toLowerCase()}`}><i/>{status}</span>; }
function ClientRows({ clients }) { return <div className="client-rows">{clients.map(c => <div className="client-row" key={c.id}><div className="client-cell"><Avatar client={c}/><div><b>{c.name}</b><small>{c.niche}</small></div></div><div className="client-row-right"><b>{money(c.value)}</b><Status status={c.status}/></div></div>)}</div>; }

export default App;
