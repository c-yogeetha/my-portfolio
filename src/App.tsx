import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import './App.css';

type Section = 'About' | 'Projects' | 'Experience' | 'Achievements' | 'Gallery' | 'Contact';
type Project = { slug: string; name: string; category: string; description: string; stack: string[]; status: string; focus: string; next: string };
const sections: Section[] = ['About', 'Projects', 'Experience', 'Achievements', 'Gallery', 'Contact'];
const featherAngles = [-78,-65,-52,-39,-26,-13,0,13,26,39,52,65,78];
const featherSections: Section[] = ['About','Projects','Experience','Achievements','Gallery','Contact','Projects','About','Projects','Experience','Achievements','Gallery','Contact','Projects','Experience','Achievements','Contact'];

const projects: Project[] = [
  { slug: 'ai-meets-aqua', name: 'AI Meets Aqua', category: 'Computer Vision · AI', description: 'An aquarium fish-monitoring system exploring fish detection, tracking and behaviour analysis using custom-trained YOLO models.', stack: ['Python','YOLO','OpenCV','React','Cloudflare'], status: 'Research & development', focus: 'Reliable fish detection in real aquarium footage, followed by multi-object tracking and behaviour analysis.', next: 'Continue model evaluation across difficult aquarium scenes, then integrate tracking and behaviour signals into the application.' },
  { slug: 'resilio', name: 'Resilio', category: 'Android · Digital Wellbeing', description: 'A privacy-conscious digital wellbeing app with local usage analytics, focus sessions, personal insights and a rule-based wellbeing advisor.', stack: ['Kotlin','Jetpack Compose','SQLite','Android'], status: 'In development', focus: 'Local-first wellbeing insights, clear screen-time patterns, focus routines and user control over personal data.', next: 'Refine the experience, validate usage statistics against Android system reporting and improve the on-device assistant.' },
  { slug: 'kevlify', name: 'Kevlify', category: 'Web · Authentication', description: 'A responsive authentication experience built around a modern React interface and a deployable backend architecture.', stack: ['React','TypeScript','Neon','Cloudflare'], status: 'In development', focus: 'A polished responsive authentication flow with a practical deployment architecture and maintainable frontend.', next: 'Complete the auth flow, validate database integration and finish the deployment and documentation.' },
  { slug: 'careerpilot', name: 'CareerPilot', category: 'AI · Career tools', description: 'A concept for a career assistant that discovers relevant opportunities, tailors application materials and keeps the user in control of every submission.', stack: ['React','TypeScript','Spring Boot','PostgreSQL'], status: 'Concept', focus: 'A user-controlled job discovery and application workflow with tailored application material and explicit approval before submission.', next: 'Validate the opportunity-matching workflow and define secure browser automation and approval boundaries before implementation.' },
];

function Peacock({ onFeather, sideView }: { onFeather: (section: Section, origin: {x:number;y:number}) => void; sideView: boolean }) {
  const scene = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const sidePupils = useRef<SVGGElement>(null);
  const head = useRef<SVGGElement>(null);
  const [hoveredSection, setHoveredSection] = useState<Section | null>(null);

  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (pupils.current) gsap.to(pupils.current, { x: x * 7, y: y * 5, duration: 0.22, ease: 'power2.out', overwrite: true });
      if (sidePupils.current) gsap.to(sidePupils.current, { x: x * 5, y: y * 4, duration: 0.22, ease: 'power2.out', overwrite: true });
      if (head.current) gsap.to(head.current, { rotation: x * 2.2, x: x * 3, duration: 0.4, ease: 'power2.out', transformOrigin: '50% 82%', overwrite: true });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    if (!scene.current) return;
    gsap.fromTo(scene.current, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' });
  }, []);

  return (
    <div className="peacock-wrap">
    <svg ref={scene} className={`peacock-art ${sideView ? 'is-side' : ''}`} viewBox="0 0 900 800" aria-label="Interactive illustrated blue peacock with a fully spread, golden illuminated tail">
      <defs>
        <radialGradient id="featherFill" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#38c9a5"/><stop offset=".58" stopColor="#087e70"/><stop offset="1" stopColor="#03453f"/></radialGradient>
        <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff4a6"/><stop offset=".45" stopColor="#ffd34e"/><stop offset="1" stopColor="#c77b20"/></linearGradient>
        <radialGradient id="eyeGold"><stop stopColor="#fff8b0"/><stop offset=".72" stopColor="#f7c52d"/><stop offset="1" stopColor="#d28b19"/></radialGradient>
        <radialGradient id="eyeBlue"><stop stopColor="#47e6e5"/><stop offset="1" stopColor="#0875bc"/></radialGradient>
        <linearGradient id="bodyBlue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#49b9ff"/><stop offset=".5" stopColor="#0876c7"/><stop offset="1" stopColor="#06447f"/></linearGradient>
        <filter id="goldGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <g className="ambient-rays" opacity=".42">
        {Array.from({length:19},(_,i)=><path key={i} d="M450 505 L450 65" transform={`rotate(${-84+i*9} 450 505)`} stroke="#e9b94b" strokeWidth="8" opacity=".23" filter="url(#softGlow)"/>)}
      </g>
      <ellipse cx="450" cy="520" rx="315" ry="285" fill="#e5aa31" opacity=".08" filter="url(#softGlow)"/>
      <g className="tail-feathers">
        {featherAngles.map((angle,i)=><g key={angle} className="feather" role="button" tabIndex={0} aria-label={`Open ${featherSections[i]} section`} onPointerEnter={()=>setHoveredSection(featherSections[i])} onPointerLeave={()=>setHoveredSection(null)} onFocus={()=>setHoveredSection(featherSections[i])} onBlur={()=>setHoveredSection(null)} onClick={e=>{const r=e.currentTarget.getBoundingClientRect();onFeather(featherSections[i],{x:r.left+r.width/2,y:r.top+r.height/2});}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const r=e.currentTarget.getBoundingClientRect();onFeather(featherSections[i],{x:r.left+r.width/2,y:r.top+r.height/2});}}} transform={`translate(450 535) rotate(${angle})`}>
          <path className="feather-halo" d="M0 8 C-66 -48 -66 -240 0 -320 C66 -240 66 -48 0 8Z" fill="none" stroke="#f8c94f" strokeWidth="9" opacity=".45" filter="url(#goldGlow)"/>
          <path className="feather-shape" d="M0 8 C-66 -48 -66 -240 0 -320 C66 -240 66 -48 0 8Z" fill="url(#featherFill)" stroke="#073e3c" strokeWidth="8"/>
          <path d="M0 -8 C-43 -74 -44 -228 0 -292 C44 -228 43 -74 0 -8Z" fill="none" stroke="#70d5b4" strokeWidth="3" opacity=".55"/>
          <ellipse cx="0" cy="-254" rx="31" ry="42" fill="#073e47" stroke="#f7c84c" strokeWidth="5" className="feather-eye"/>
          <ellipse cx="0" cy="-254" rx="23" ry="32" fill="url(#eyeGold)"/>
          <ellipse cx="0" cy="-254" rx="16" ry="23" fill="url(#eyeBlue)"/>
          <path d="M0 -273 C-14 -268 -15 -247 0 -237 C15 -247 14 -268 0 -273Z" fill="#0757a0"/>
          <path d="M-7 -265 Q0 -271 7 -265" fill="none" stroke="#b6fff0" strokeWidth="3" opacity=".8"/>
          <path className="feather-hit" d="M0 8 C-66 -48 -66 -240 0 -320 C66 -240 66 -48 0 8Z" fill="transparent"/>
        </g>)}
      </g>
      <g className="inner-feathers">
        {[-60,-48,-36,-24,-12,0,12,24,36,48,60].map((angle,i)=><g key={angle} className="feather inner-feather" role="button" tabIndex={0} aria-label={`Open ${featherSections[(i+3)%featherSections.length]} section`} onPointerEnter={()=>setHoveredSection(featherSections[(i+3)%featherSections.length])} onPointerLeave={()=>setHoveredSection(null)} onFocus={()=>setHoveredSection(featherSections[(i+3)%featherSections.length])} onBlur={()=>setHoveredSection(null)} onClick={e=>{const r=e.currentTarget.getBoundingClientRect();onFeather(featherSections[(i+3)%featherSections.length],{x:r.left+r.width/2,y:r.top+r.height/2});}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const r=e.currentTarget.getBoundingClientRect();onFeather(featherSections[(i+3)%featherSections.length],{x:r.left+r.width/2,y:r.top+r.height/2});}}} transform={`translate(450 570) rotate(${angle}) scale(.72 .72)`}>
          <path className="feather-halo" d="M0 8 C-66 -48 -66 -240 0 -320 C66 -240 66 -48 0 8Z" fill="none" stroke="#f8c94f" strokeWidth="10" opacity=".5" filter="url(#goldGlow)"/>
          <path className="feather-shape" d="M0 8 C-66 -48 -66 -240 0 -320 C66 -240 66 -48 0 8Z" fill="url(#featherFill)" stroke="#073e3c" strokeWidth="8"/>
          <ellipse cx="0" cy="-254" rx="31" ry="42" fill="#073e47" stroke="#f7c84c" strokeWidth="5"/>
          <ellipse cx="0" cy="-254" rx="23" ry="32" fill="url(#eyeGold)"/>
          <ellipse cx="0" cy="-254" rx="16" ry="23" fill="url(#eyeBlue)"/>
          <path d="M0 -273 C-14 -268 -15 -247 0 -237 C15 -247 14 -268 0 -273Z" fill="#0757a0"/>
          <path className="feather-hit" d="M0 8 C-66 -48 -66 -240 0 -320 C66 -240 66 -48 0 8Z" fill="transparent"/>
        </g>)}
      </g>
      <g className="body-shadow"><ellipse cx="450" cy="710" rx="112" ry="28" fill="#000" opacity=".35" filter="url(#softGlow)"/></g>
      <g className="peacock-body">
        <path d="M398 566 C366 625 370 711 410 746 C432 769 470 769 492 746 C532 711 534 625 502 566Z" fill="url(#bodyBlue)" stroke="#063e7b" strokeWidth="9"/>
        <path d="M401 653 Q365 630 350 671 Q343 718 395 728 Q418 707 401 653Z" fill="#126ab5" stroke="#063e7b" strokeWidth="8"/>
        <path d="M499 653 Q535 630 550 671 Q557 718 505 728 Q482 707 499 653Z" fill="#126ab5" stroke="#063e7b" strokeWidth="8"/>
        <path d="M414 620 Q450 638 484 620" fill="none" stroke="#75d5ff" strokeWidth="6" opacity=".6"/>
        <path d="M426 739 L421 785 M476 739 L481 785" stroke="#d97835" strokeWidth="12" strokeLinecap="round"/>
        <path d="M421 781 l-30 12 m30 -12 l-9 21 m69 -21 l30 12 m-30 -12 l9 21" stroke="#e98d3d" strokeWidth="9" strokeLinecap="round"/>
      </g>
      <g ref={head} className="peacock-head">
        <path d="M450 388 C395 388 365 431 370 492 C374 548 409 574 450 574 C491 574 526 548 530 492 C535 431 505 388 450 388Z" fill="url(#bodyBlue)" stroke="#063e7b" strokeWidth="10"/>
        <path d="M438 390 Q425 350 413 330 M450 385 Q450 335 450 314 M462 390 Q477 350 489 330" stroke="#125aab" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <circle cx="413" cy="327" r="13" fill="#1d75ca" stroke="#063e7b" strokeWidth="5"/><circle cx="450" cy="311" r="14" fill="#1d75ca" stroke="#063e7b" strokeWidth="5"/><circle cx="489" cy="327" r="13" fill="#1d75ca" stroke="#063e7b" strokeWidth="5"/>
        <g className="eye-pair">
          <ellipse cx="416" cy="474" rx="37" ry="46" fill="#f5fbff" stroke="#073e70" strokeWidth="5"/><ellipse cx="484" cy="474" rx="37" ry="46" fill="#f5fbff" stroke="#073e70" strokeWidth="5"/>
          <g ref={pupils}>
            <ellipse cx="418" cy="480" rx="22" ry="30" fill="#062c4c"/><ellipse cx="482" cy="480" rx="22" ry="30" fill="#062c4c"/>
            <circle cx="425" cy="467" r="8" fill="#fff"/><circle cx="489" cy="467" r="8" fill="#fff"/>
            <circle cx="410" cy="491" r="4" fill="#7edfff"/><circle cx="474" cy="491" r="4" fill="#7edfff"/>
          </g>
        </g>
        <path d="M391 438 Q415 413 438 435 M462 435 Q485 413 509 438" stroke="#073e70" strokeWidth="7" fill="none" strokeLinecap="round"/>
        <path d="M432 518 Q450 501 468 518 L450 550Z" fill="#ffad42" stroke="#a94f1c" strokeWidth="5"/>
        <path d="M450 535 L450 548" stroke="#8b451d" strokeWidth="4"/>
      </g>
      <g className="side-character">
        <path d="M430 565 C402 613 411 701 466 739 C511 769 568 742 580 696 C592 649 555 600 501 580Z" fill="url(#bodyBlue)" stroke="#063e7b" strokeWidth="10"/>
        <path d="M455 588 C432 550 438 489 469 451 C490 426 527 426 546 449 C565 474 555 516 535 546 L520 602Z" fill="url(#bodyBlue)" stroke="#063e7b" strokeWidth="10"/>
        <path d="M535 464 Q575 443 600 474 Q578 498 540 493Z" fill="#ffad42" stroke="#a94f1c" strokeWidth="6"/>
        <path d="M539 473 L590 476" stroke="#8b451d" strokeWidth="3"/>
        <ellipse cx="514" cy="465" rx="27" ry="34" fill="#f5fbff" stroke="#073e70" strokeWidth="5"/>
        <g ref={sidePupils}><ellipse cx="521" cy="470" rx="15" ry="23" fill="#062c4c"/><circle cx="526" cy="459" r="7" fill="#fff"/></g>
        <path d="M485 430 Q476 392 465 374 M506 427 Q512 383 520 361" stroke="#125aab" strokeWidth="9" fill="none" strokeLinecap="round"/>
        <circle cx="464" cy="370" r="12" fill="#1d75ca" stroke="#063e7b" strokeWidth="5"/><circle cx="522" cy="357" r="12" fill="#1d75ca" stroke="#063e7b" strokeWidth="5"/>
        <path d="M480 735 L472 785 M539 733 L552 782" stroke="#d97835" strokeWidth="12" strokeLinecap="round"/>
        <path d="M472 781 l-27 13 m27 -13 l-8 20 m88 -20 l26 12 m-26 -12 l10 20" stroke="#e98d3d" strokeWidth="9" strokeLinecap="round"/>
      </g>
      <g className="sparkles" fill="#ffe28a">
        {[[225,365],[680,340],[280,620],[640,610],[355,230],[570,220],[190,500],[730,500]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?3:2} />)}
      </g>
    </svg>
    {hoveredSection && <div className="feather-tooltip" role="status"><span>EXPLORE</span><strong>{hoveredSection}</strong><span>↗</span></div>}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return <article className="project-card">
    <button className="project-open" onClick={() => onOpen(project)} aria-label={"View details for " + project.name}>
      <div className="project-card-top"><span>{project.category}</span><span className="project-index">↗</span></div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tag-list">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
      <small>{project.status} · View details</small>
    </button>
  </article>;
}

function ProjectDetail({ project, onBack }: { project: Project; onBack: () => void }) {
  return <div className="project-detail">
    <button className="detail-back" onClick={onBack}>← All projects</button>
    <p className="eyebrow">{project.category.toUpperCase()}</p>
    <h3>{project.name}</h3>
    <p className="detail-description">{project.description}</p>
    <div className="detail-columns">
      <article><span>PROJECT FOCUS</span><p>{project.focus}</p></article>
      <article><span>WHAT'S NEXT</span><p>{project.next}</p></article>
    </div>
    <h4>TECHNOLOGY</h4>
    <div className="tag-list">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
    <p className="detail-status">Status: {project.status}</p>
    <p className="detail-note">Project details are a concise overview. Implementation metrics, source links and live demos will be added only when verified.</p>
  </div>;
}

function SectionContent({ section, onBack, origin, selectedProject, onProject, onProjectBack }: { section: Section; onBack: () => void; origin: {x:number;y:number}; selectedProject: Project | null; onProject: (project: Project) => void; onProjectBack: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousFocus = useRef<HTMLElement | SVGElement | null>(null);
  useEffect(() => {
    if (!previousFocus.current && (document.activeElement instanceof HTMLElement || document.activeElement instanceof SVGElement)) previousFocus.current = document.activeElement;
    headingRef.current?.focus();
  }, [section, selectedProject]);
  useEffect(() => () => { previousFocus.current?.focus(); }, []);
  const trapTab = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const items = event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])');
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === headingRef.current)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };
  const titles: Record<Section,string> = { About:'A little about me',Projects:'Things I have built',Experience:'Where I have learned',Achievements:'Milestones along the way',Gallery:'Beyond the code',Contact:'Let’s build something' };
  return <div className="section-overlay" style={{"--zoom-x":origin.x+"px","--zoom-y":origin.y+"px"} as CSSProperties} role="dialog" aria-modal="true" aria-labelledby="section-heading" onKeyDown={trapTab}>
    <button className="close-overlay" onClick={onBack}>← Back to peacock</button>
    <div className="section-content">
      <p className="eyebrow">EXPLORE THE FEATHERS · {section.toUpperCase()}</p>
      <h2 ref={headingRef} id="section-heading" tabIndex={-1}>{titles[section]}</h2>
      {section==='About' && <><p>I’m Yogeetha, an engineering student who enjoys turning ambitious ideas into working software. My interests span full-stack development, AI, computer vision and thoughtful user experiences.</p><div className="fact-grid"><span>Computer Science & Engineering</span><span>Atria Institute of Technology</span><span>Java · React · Kotlin</span><span>AI · Cloud · Product building</span></div></>}
      {section==='Projects' && (selectedProject ? <ProjectDetail project={selectedProject} onBack={onProjectBack}/> : <div className="projects-grid">{projects.map(project=><ProjectCard key={project.slug} project={project} onOpen={onProject}/>)}</div>)}
      {section==='Experience' && <div className="timeline"><article><span>2026</span><h3>FOSSEE Osdag Fellowship</h3><p>Working on structural engineering software tasks involving beam-column connection design and capacity calculations.</p></article><article><span>2026</span><h3>Student developer & project builder</h3><p>Building Android, web and AI projects while exploring deployment, cloud infrastructure and practical engineering workflows.</p></article></div>}
      {section==='Achievements' && <div className="fact-grid"><span>Kevlify — RWD Expo 1st place</span><span>IDT Expo — 3rd place</span><span>NCC B Certificate</span><span>GDG learning badges</span><span>AWS Cloud Club Atria</span><span>Cybersecurity Club</span></div>}
      {section==='Gallery' && <p>A collection of experiments, event moments, prototypes and things that inspire the work. More visuals will be added as the portfolio content is curated.</p>}
      {section==='Contact' && <div className="contact-links"><a href="https://github.com/c-yogeetha" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/c-yogeetha/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>}
      <button className="gold-button" onClick={onBack}>Return to the peacock</button>
    </div>
  </div>;
}

function MusicPanel({ onClose }: { onClose: () => void }) {
  const [query,setQuery] = useState('');
  const [embed,setEmbed] = useState('');
  const [error,setError] = useState('');
  const search = () => {
    const value=query.trim();
    if(!value){setError('Enter a song title or paste a music link.');return;}
    const youtube=value.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
    const spotify=value.match(/open\.spotify\.com\/(track|album|playlist)\/([\w]+)/);
    if(youtube){setEmbed(`https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1`);setError('');return;}
    if(spotify){setEmbed(`https://open.spotify.com/embed/${spotify[1]}/${spotify[2]}`);setError('');return;}
    setEmbed('');
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(value)}`,'_blank','noopener,noreferrer');
    setError('Choose a result on YouTube, then paste its link here to play it in this panel.');
  };
  return <aside className="music-panel" aria-label="Music player">
    <div className="panel-heading">SOUNDTRACK <button onClick={onClose} aria-label="Close music panel">×</button></div>
    <p>Search a song title without using a developer API key, or paste a Spotify / YouTube link.</p>
    <form onSubmit={e=>{e.preventDefault();search();}}><input aria-label="Song title or music link" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Song name, artist or music link"/><button className="music-search" type="submit">Play / Search ↗</button></form>
    {error && <small className="music-message">{error}</small>}
    {embed && <div className="music-embed"><iframe src={embed} title="Selected music" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"/></div>}
    <small>Playback is visitor-initiated. Song-name searches open YouTube results; playback embeds use the provider's official player.</small>
  </aside>;
}

export default function App() {
  const [active, setActive] = useState<Section | null>(() => sections.find(s=>s.toLowerCase()===location.hash.slice(1).split('/')[0])??null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => projects.find(p=>p.slug===location.hash.split('/')[1])??null);
  const [zoomOrigin, setZoomOrigin] = useState({x:window.innerWidth/2,y:window.innerHeight/2});
  const [sideView, setSideView] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const openSection = (section: Section, origin?: {x:number;y:number}) => {
    setSelectedProject(null);
    if(origin) setZoomOrigin(origin); else setZoomOrigin({x:window.innerWidth/2,y:window.innerHeight/2});
    setActive(section);
    setMenuOpen(false);
    history.pushState({ section }, '', `#${section.toLowerCase()}`);
  };
  const closeSection = () => { setActive(null); setSelectedProject(null); setZoomOrigin({x:window.innerWidth/2,y:window.innerHeight/2}); history.pushState({}, '', location.pathname); };
  const openProject = (project: Project) => { setSelectedProject(project); history.pushState({ section: 'Projects', project: project.slug }, '', '#projects/' + project.slug); };
  const backToProjects = () => { setSelectedProject(null); history.pushState({ section: 'Projects' }, '', '#projects'); };
  useEffect(() => {
    const onPop = () => { const parts=location.hash.slice(1).split('/'); setActive(sections.find(s=>s.toLowerCase()===parts[0])??null); setSelectedProject(projects.find(p=>p.slug===parts[1])??null); setZoomOrigin({x:window.innerWidth/2,y:window.innerHeight/2}); };
    const onKeyDown = (event: KeyboardEvent) => { if(event.key==='Escape'){ if(selectedProject){backToProjects();} else if(active){closeSection();} else if(menuOpen){setMenuOpen(false);} else if(musicOpen){setMusicOpen(false);} } };
    window.addEventListener('popstate',onPop);
    window.addEventListener('keydown',onKeyDown);
    return ()=>{window.removeEventListener('popstate',onPop);window.removeEventListener('keydown',onKeyDown);};
  }, [active, selectedProject, menuOpen, musicOpen]);

  return <main className="portfolio-shell" id="main-content" tabIndex={-1}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="topbar">
      <a className="wordmark" href="#" onClick={e=>{e.preventDefault();closeSection();}}>CY<span>.</span></a>
      <div className="topbar-actions">
        <button className="text-button" onClick={()=>setRecruiterMode(v=>!v)}>{recruiterMode?'Creative view':'Recruiter view'} <span>↗</span></button>
        <button className="text-button" onClick={()=>openSection('Contact')}>Let's connect <span>↗</span></button>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>{setMusicOpen(false);setMenuOpen(v=>!v);}}><span/><span/></button>
      </div>
    </header>

    {recruiterMode ? <section className="recruiter-view">
      <p className="eyebrow">RECRUITER QUICK VIEW</p><h1>Yogeetha C.</h1><p className="recruiter-intro">Engineering student · Full-stack developer · AI & computer vision enthusiast</p>
      <div className="recruiter-columns"><article><h2>Focus</h2><p>Java, React, TypeScript, Kotlin, Python, AI/ML, computer vision and cloud deployment.</p></article><article><h2>Selected work</h2><ul>{projects.map(p=><li key={p.name}><strong>{p.name}</strong> — {p.category}</li>)}</ul></article><article><h2>Education & highlights</h2><p>Atria Institute of Technology · CGPA 9.52 (latest shared)</p><p>FOSSEE Osdag Fellowship · NCC B Certificate · Project expo awards</p></article></div>
      <div className="contact-links"><a href="https://github.com/c-yogeetha" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/c-yogeetha/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
      <button className="gold-button" onClick={()=>setRecruiterMode(false)}>Return to interactive portfolio</button>
    </section> : <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot"/> ENGINEER · BUILDER · CREATOR</p>
        <h1>Curiosity,<br/><em>in full bloom.</em></h1>
        <p className="hero-subtitle">A little world of things I've imagined, designed and built.</p>
      </div>
      <div className="peacock-stage">
        <div className="stage-aura"/>
        <Peacock onFeather={openSection} sideView={sideView}/>
        <div className="stage-caption">AN INTERACTIVE PORTFOLIO <span>✦</span></div>
      </div>
      <div className="hero-footer">
        <span>MOVE YOUR CURSOR — THE PEACOCK IS WATCHING</span>
        <button className="turn-button" onClick={()=>setSideView(v=>!v)}>{sideView?'↶ FRONT VIEW':'↻ TURN PEACOCK'}</button>
      </div>
    </section>}

    {menuOpen && <nav className="menu-panel" aria-label="Main navigation">{sections.map(s=><button key={s} onClick={()=>openSection(s)}>{s}<span>↗</span></button>)}<button onClick={()=>{setRecruiterMode(true);setMenuOpen(false);}}>Recruiter quick view<span>↗</span></button><button onClick={closeSection}>Home<span>⌂</span></button></nav>}
    <button className="music-fab" aria-label="Open music controls" aria-expanded={musicOpen} onClick={()=>{setMenuOpen(false);setMusicOpen(v=>!v);}}>♫</button>
    {musicOpen && <MusicPanel onClose={()=>setMusicOpen(false)}/>}
    {active && <SectionContent section={active} onBack={closeSection} origin={zoomOrigin} selectedProject={selectedProject} onProject={openProject} onProjectBack={backToProjects}/>}
  </main>;
}
