import React, { useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, CircleHelp, Clapperboard, Clock3, Film, FolderOpen, LayoutDashboard, MoreHorizontal, Plus, Search, Settings2, Users, Video, WandSparkles } from 'lucide-react';

const projects = [
 {name:'After the Tide',type:'SHORT FILM',status:'IN POST-PRODUCTION',progress:78,due:'Due in 4 days',color:'sand',initials:'AT',image:'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=700&q=80'},
 {name:'Soft Machines',type:'BRAND FILM',status:'IN PRODUCTION',progress:46,due:'Due in 9 days',color:'rose',initials:'SM',image:'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=700&q=80'},
 {name:'The Long Way Home',type:'DOCUMENTARY',status:'PRE-PRODUCTION',progress:24,due:'Due in 16 days',color:'blue',initials:'LH',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=80'}
];
const activity=[['Mira Sen','uploaded a new cut','After the Tide','12 min ago','film'],['Aarav Mehta','left 3 comments','Soft Machines','1 hour ago','comment'],['You','approved the storyboard','The Long Way Home','Yesterday','check']];
export default function Dashboard(){
 const [active,setActive]=useState('Overview');
 const [query,setQuery]=useState('');
 const [showNew,setShowNew]=useState(false);
 const [newName,setNewName]=useState('');
 const filtered=projects.filter(p=>p.name.toLowerCase().includes(query.toLowerCase()));
 return <div className="workspace-app">
  <aside className="workspace-sidebar">
   <a href="/" className="workspace-brand"><span className="workspace-brand-mark">F.</span><span>FRAME<small>PRODUCTION WORKSPACE</small></span></a>
   <div className="workspace-switch"><span className="workspace-avatar">F</span><span>FRAME Studio<small>Free workspace</small></span><ChevronDown size={15}/></div>
   <span className="workspace-label">WORKSPACE</span>
   <nav className="workspace-nav">
    {[['Overview',LayoutDashboard],['My projects',FolderOpen],['Production',Clapperboard],['Storyboard',Film],['Shot lists',Video],['Creative review',WandSparkles]].map(([name,Icon])=><button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon size={17}/>{name}{name==='Creative review'&&<i>3</i>}</button>)}
   </nav>
   <span className="workspace-label tools-label">TOOLS</span>
   <nav className="workspace-nav"><button onClick={()=>setActive('Team')} className={active==='Team'?'active':''}><Users size={17}/>Team</button><button onClick={()=>setActive('Settings')} className={active==='Settings'?'active':''}><Settings2 size={17}/>Settings</button></nav>
   <div className="workspace-sidebar-bottom"><div className="workspace-help"><CircleHelp size={17}/><span>Need a hand?<small>Visit the help centre</small></span><ArrowUpRight size={14}/></div><div className="workspace-user"><span className="workspace-user-avatar">BS</span><span>Studio Member<small>Demo account</small></span><MoreHorizontal size={18}/></div></div>
  </aside>
  <main className="workspace-main">
   <header className="workspace-topbar"><div className="workspace-breadcrumb">Workspace <span>/</span> <b>{active}</b></div><div className="workspace-top-actions"><span className="workspace-live"><i/> ALL SYSTEMS NORMAL</span><button aria-label="Notifications" className="workspace-icon-button"><Bell size={18}/><i/></button><span className="workspace-top-avatar">BS</span></div></header>
   <div className="workspace-content">
    <div className="workspace-welcome"><div><div className="workspace-overline"><span/> MONDAY, DECEMBER 07, 2026</div><h1>Good afternoon<span>.</span></h1><p>Your next frame is waiting. Here's what's moving across the studio.</p></div><button className="workspace-create" onClick={()=>setShowNew(true)}><Plus size={17}/> NEW PROJECT</button></div>
    <div className="workspace-stat-grid">
     <article className="workspace-stat"><div><span>ACTIVE PROJECTS</span><FolderOpen size={17}/></div><strong>08</strong><small><b>+2</b> from last month</small><div className="workspace-stat-bars"><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
     <article className="workspace-stat"><div><span>IN PRODUCTION</span><Video size={17}/></div><strong>03</strong><small>Across 2 production teams</small><div className="workspace-stat-line"><i style={{width:'62%'}}/></div></article>
     <article className="workspace-stat"><div><span>AWAITING REVIEW</span><WandSparkles size={17}/></div><strong>05</strong><small><b className="stat-alert">2 need your attention</b></small><div className="workspace-stat-line review"><i style={{width:'42%'}}/></div></article>
     <article className="workspace-stat"><div><span>UPCOMING DEADLINES</span><CalendarDays size={17}/></div><strong>04</strong><small>Next one in <b>4 days</b></small><div className="workspace-stat-line deadline"><i style={{width:'78%'}}/></div></article>
    </div>
    <section className="workspace-projects-section">
     <div className="workspace-section-heading"><div><span className="workspace-section-kicker">YOUR STUDIO, IN MOTION</span><h2>Active productions <span>— 08</span></h2></div><button className="workspace-view-all" onClick={()=>setActive('My projects')}>VIEW ALL PROJECTS <ArrowUpRight size={14}/></button></div>
     <div className="workspace-project-tools"><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a production..."/></label><button><Activity size={15}/> FILTER <ChevronDown size={14}/></button></div>
     <div className="workspace-project-grid">{filtered.map((p,i)=><article className="workspace-project-card" key={p.name}><div className="workspace-project-image"><img src={p.image} alt=""/><span>{p.type}</span><button aria-label="More project options"><MoreHorizontal size={19}/></button></div><div className="workspace-project-info"><div className="workspace-project-title"><div><h3>{p.name}</h3><span>{p.status}</span></div><ArrowUpRight size={17}/></div><div className="workspace-progress-label"><span>PROJECT PROGRESS</span><b>{p.progress}%</b></div><div className="workspace-progress"><i style={{width:p.progress+'%'}}/></div><div className="workspace-project-foot"><span><Clock3 size={13}/>{p.due}</span><div className="workspace-mini-avatars"><i>MS</i><i>AM</i><i>+2</i></div></div></div></article>)}</div>
    </section>
    <div className="workspace-bottom-grid">
     <section className="workspace-panel"><div className="workspace-panel-heading"><div><span className="workspace-section-kicker">WHAT'S HAPPENING</span><h2>Recent activity</h2></div><button>•••</button></div><div className="workspace-activity-list">{activity.map(([person,action,project,time,type])=><div className="workspace-activity" key={person+project}><span className={'workspace-activity-icon '+type}>{type==='film'?<Film size={15}/>:type==='check'?<Check size={15}/>:<WandSparkles size={15}/>}</span><p><b>{person}</b> {action}<br/><span>{project}</span></p><time>{time}</time></div>)}</div></section>
     <section className="workspace-panel deadline-panel"><div className="workspace-panel-heading"><div><span className="workspace-section-kicker">KEEP IT MOVING</span><h2>Coming up</h2></div><CalendarDays size={18}/></div><div className="workspace-deadline"><span className="workspace-date-tile"><b>11</b><small>DEC</small></span><div><b>Final colour grade</b><small>After the Tide · Post-production</small></div><ArrowUpRight size={15}/></div><div className="workspace-deadline"><span className="workspace-date-tile"><b>16</b><small>DEC</small></span><div><b>Location recce</b><small>Soft Machines · Production</small></div><ArrowUpRight size={15}/></div><div className="workspace-deadline"><span className="workspace-date-tile"><b>23</b><small>DEC</small></span><div><b>Rough cut review</b><small>The Long Way Home · Edit</small></div><ArrowUpRight size={15}/></div></section>
    </div>
    <footer className="workspace-footer"><span>FRAME WORKSPACE <i>·</i> BUILT FOR THE STORIES STILL IN MOTION</span><span>DEMO ENVIRONMENT <i>●</i></span></footer>
   </div>
  </main>
  {showNew&&<div className="workspace-new-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setShowNew(false)}><form className="workspace-new-modal" onSubmit={e=>{e.preventDefault();setShowNew(false);setNewName('');}}><button type="button" className="workspace-new-close" onClick={()=>setShowNew(false)}>×</button><span className="workspace-section-kicker">START SOMETHING NEW</span><h2>New production<span>.</span></h2><label>PROJECT NAME<input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Give your project a name" required/></label><button className="workspace-create" type="submit"><Plus size={16}/> CREATE PROJECT</button><small>Demo interface — project data is not saved yet.</small></form></div>}
 </div>;
}
