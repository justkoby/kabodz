import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,ArrowRight,Menu,X,ChevronDown,ChevronLeft,ChevronRight,Check,Instagram,Phone,MapPin,MessageCircle,CalendarDays,Heart,Flower2,Camera,Briefcase,Mic,Play,Moon,Sun} from 'lucide-react';
import {imagery,business,services,gallery,packages,whatsapp} from './data.js';
import {serviceDetails,commitment} from './service-details.js';
import {real,portfolio,testimonials} from './portfolio.js';
import './styles.css';

function Photo({image,className='',style={}}){
 if(image.video)return <div className={'photo actual-photo '+className} style={style}><video src={image.video} poster={image.src} autoPlay loop muted playsInline controls={className.includes('detail-image')} style={{display:'block',width:'100%',height:'100%',position:'absolute',inset:0,objectFit:'cover',objectPosition:image.position||'center'}}/></div>;
 if(image.direct)return <div className={'photo actual-photo '+className} style={style}><img src={image.src} alt={image.alt} loading={className.includes('hero-photo')?'eager':'lazy'} style={{objectPosition:image.position||'center'}}/></div>;
 const {src,width,height,x,y,w,h,alt}=image;
 return <div role="img" aria-label={alt} className={'photo '+className} style={{aspectRatio:w/h,'--ratio':w/h,...style}}><div className="photo-crop" style={{backgroundImage:'url("'+src+'")',backgroundSize:(width/w*100)+'% '+(height/h*100)+'%',backgroundPosition:(x/(width-w)*100)+'% '+(y/(height-h)*100)+'%'}}/></div>;
}
function Logo({footer=false}){return <a className={'brand '+(footer?'brand-footer':'')} href="#home" aria-label="Kabod Stylez homepage"><Photo image={imagery.logo} className="brand-mark"/><span><strong>Kabod Stylez</strong><small>Events &amp; Lifestyle</small></span></a>}
const nav=[['Home','home'],['About','about'],['Services','services'],['Portfolio','gallery'],['Testimonials','testimonials'],['Packages','packages'],['Contact','contact']];
function applyTheme(theme){
 document.documentElement.dataset.theme=theme;
 localStorage.setItem('kabod-theme',theme);
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#0b0a08':'#f3f0e8');
}
function ThemeToggle({theme,onToggle}){
 const dark=theme==='dark';
 return <button type="button" className="theme-toggle" aria-pressed={dark} aria-label={dark?'Switch to light mode':'Switch to dark mode'} onClick={onToggle}>{dark?<Sun size={16}/>:<Moon size={16}/>}<span>{dark?'Light':'Dark'}</span></button>
}
function Header(){
 const [open,setOpen]=useState(false);
 const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme==='dark'?'dark':'light');
 const toggleTheme=()=>{const next=theme==='dark'?'light':'dark';applyTheme(next);setTheme(next)};
 useEffect(()=>{const onKey=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
 return <header className="header"><div className="header-inner"><div className="header-left"><a href="#services">Services</a><a href="#gallery">Work</a><a href="#about">About</a></div><Logo/><div className="header-right"><a href="#packages">Packages</a><a href="#contact">Contact</a><ThemeToggle theme={theme} onToggle={toggleTheme}/><a className="header-enquire" href="#contact">Plan your event</a></div><div className="header-mobile-tools"><ThemeToggle theme={theme} onToggle={toggleTheme}/><button className="menu-toggle" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button></div></div><nav aria-label="Main navigation" className={open?'mobile-nav open':'mobile-nav'}>{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}<a href="#/services/bridal-beauty" onClick={()=>setOpen(false)}>Bridal & Beauty</a></nav></header>
}
const heroColumns=[
 [
  {src:'hero/DSCF0114.jpg.webp',title:'BRIDAL MORNING',tag:'ELEGANT PREPARATION'},
  {src:'hero/DSCF0250.jpg.webp',title:'FINISHING TOUCHES',tag:'BRIDAL JEWELLERY & STYLING'},
  {src:'hero/DSCF0447.jpg.webp',title:'THE VOWS',tag:'CEREMONY MOMENTS'},
  {src:'hero/IMG_1864.JPG.webp',title:'BRIDAL GLAM',tag:'SIGNATURE MAKEUP ARTISTRY'},
 ],
 [
  {src:'hero/DSCF0135.jpg.webp',title:'BRIDAL PREPARATION',tag:'MORNING SUITE MOMENTS'},
  {src:'hero/DSCF0251.jpg.webp',title:'JEWELLERY & GRACE',tag:'BRIDAL DRESSING SUITE'},
  {src:'hero/DSCF0448.jpg.webp',title:'HEARTFELT VOWS',tag:'WEDDING CEREMONY'},
  {src:'hero/IMG_1866.JPG.webp',title:'RADIANT BRIDE',tag:'SOFT GLAM & BEAUTY'},
 ],
 [
  {src:'hero/DSCF0240.jpg.webp',title:'THE DRESSING SUITE',tag:'GETTING READY TOGETHER'},
  {src:'hero/DSCF0258.jpg.webp',title:'JOYFUL REVEAL',tag:'BRIDAL BOUQUET & GOWN'},
  {src:'hero/IMG_1862.JPG.webp',title:'QUIET ELEGANCE',tag:'BRIDAL MORNING PORTRAIT'},
  {src:'hero/IMG_1868.JPG.webp',title:'THE FINAL DETAIL',tag:'BRIDAL BEAUTY & JEWELLERY'},
 ],
 [
  {src:'hero/DSCF0373.jpg.webp',title:'THE VEIL REVEAL',tag:'COUPLE CEREMONY MOMENT'},
  {src:'hero/IMG_1863.JPG.webp',title:'TIMELESS BEAUTY',tag:'BRIDAL BOUQUET & MAKEUP'},
  {src:'hero/IMG_1870.JPG.webp',title:'MONOCHROME GRACE',tag:'EDITORIAL BRIDAL PORTRAIT'},
 ],
];
const heroMarqueeItems=['Wedding Planning','Luxury Décor','Bridal Styling','Floral Design','Corporate Events','Day-Of Coordination','MC & Hosting'];
function measureCycle(track,grid,count){
 if(track&&track.children.length>count){
  const h=track.children[count].offsetTop-track.children[0].offsetTop;
  if(h>0)return h;
 }
 if(grid){
  const s=getComputedStyle(grid);
  const cardH=parseFloat(s.getPropertyValue('--project-card-height'))||440;
  const gap=parseFloat(getComputedStyle(track||grid).rowGap)||parseFloat(s.getPropertyValue('--project-track-gap'))||32;
  if(count>0)return count*(cardH+gap);
 }
 return 1888;
}
function Hero(){
 const gridRef=useRef(null);
 const trackRefs=[useRef(null),useRef(null),useRef(null),useRef(null)];
 const [isMobile,setIsMobile]=useState(()=>typeof window!=='undefined'&&window.innerWidth<=768);
 useEffect(()=>{
  const onResize=()=>setIsMobile(window.innerWidth<=768);
  onResize();
  window.addEventListener('resize',onResize);
  return()=>window.removeEventListener('resize',onResize);
 },[]);
 const mobileCol1=[...heroColumns[0],...heroColumns[2]];
 const mobileCol2=[...heroColumns[1],...heroColumns[3]];
 const cols=isMobile?[mobileCol1,mobileCol2]:heroColumns;
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced)return;
  let raf=0;
  let autoOffset=0;
  const speeds=[1,1.15,0.95,1.1];
  const phases=isMobile?[0,180]:[0,320,640,960];
  const tick=()=>{
   autoOffset+=0.55;
   const scrollBoost=window.scrollY*0.35;
   const base=autoOffset+scrollBoost;
   cols.forEach((col,idx)=>{
    const el=trackRefs[idx].current;
    if(!el)return;
    const cycle=measureCycle(el,gridRef.current,col.length);
    if(cycle<=0)return;
    const pos=-(((base*speeds[idx]+phases[idx])%cycle+cycle)%cycle);
    el.style.transform=`translate3d(0, ${pos}px, 0)`;
   });
   raf=requestAnimationFrame(tick);
  };
  raf=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(raf);
 },[isMobile]);
 return <section id="home" className="hero ogk-hero">
  <div ref={gridRef} className="ogk-hero-grid" aria-hidden="true">
   {cols.map((col,cIdx)=>{
    const repeated=[...col,...col,...col];
    return <div className="ogk-hero-col" key={cIdx}>
     <div className="ogk-hero-track" ref={trackRefs[cIdx]}>
      {repeated.map((item,i)=><div className="ogk-hero-tile" key={`${cIdx}-${i}`}>
       <img src={item.src} alt={item.title} className="ogk-hero-tile-img" loading="eager" decoding="async"/>
       <div className="ogk-hero-tile-overlay"/>
       <div className="ogk-hero-tile-info">
        <span className="ogk-hero-tile-title">{item.title}</span>
        <span className="ogk-hero-tile-tag">{item.tag}</span>
       </div>
      </div>)}
     </div>
    </div>;
   })}
  </div>
  <div className="ogk-hero-card">
   <span className="ogk-hero-subtitle">Lusaka · Weddings · Events · Lifestyle</span>
   <h1 className="ogk-hero-title">Kabod <em>Stylez</em></h1>
   <p className="ogk-hero-body">Thoughtful wedding planning, luxury décor, bridal styling and seamless event coordination crafted around your story.</p>
   <p className="ogk-hero-tagline">Your moments. Our masterpiece.</p>
   <div className="ogk-hero-actions">
    <a className="button" href="#contact">Plan your event</a>
    <a className="ogk-hero-secondary" href="#gallery">Explore work <ArrowUpRight size={15}/></a>
   </div>
  </div>
  <div className="ogk-partners-card" aria-hidden="true">
   <span className="ogk-partners-label">Signature Experiences</span>
   <div className="ogk-marquee-wrapper">
    <div className="ogk-marquee-track">
     {[0,1].map(g=><div className="ogk-marquee-group" key={g}>{heroMarqueeItems.map(item=><span className="ogk-marquee-item" key={item}>{item}</span>)}</div>)}
    </div>
   </div>
  </div>
 </section>;
}
function SectionHead({label,title,description,center=false}){return <div className={'section-head '+(center?'center':'')}><div className="eyebrow">{label}</div><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
function About(){return <section id="about" className="about section"><div className="container about-grid"><div className="about-images"><Photo image={real.aboutPortrait} className="about-main"/></div><div className="about-copy"><SectionHead label="About" title="More than events. It's a lifestyle."/>{commitment.map(p=><p key={p}>{p}</p>)}<a className="text-link" href="#contact">Start a conversation <ArrowRight size={18}/></a></div></div></section>}
function Services(){return <section id="services" className="section services"><div className="container"><SectionHead label="Services" title="Plan. Style. Celebrate." description="Wedding planning, engagements, event management, décor, family celebrations, corporate events and hosting."/><div className="service-rows">{serviceDetails.filter(s=>s.slug!=='bridal-beauty').map((service,i)=><a className="service-row" key={service.slug} href={'#/services/'+service.slug}><span className="service-num">{String(i+1).padStart(2,'0')}</span><div className="service-row-copy"><h3>{service.title}</h3><p>{service.short}</p></div><Photo image={service.image} className="service-row-photo"/></a>)}</div></div></section>}
function Beauty(){return <section className="section beauty-intro" id="beauty"><div className="container beauty-grid"><div className="beauty-copy"><SectionHead label="Bridal & Beauty" title="Look beautiful. Feel confident." description="Bridal makeup, wedding outfits, preparation, car hire and photography."/><a className="button" href="#/services/bridal-beauty">See bridal services</a></div><div className="beauty-photos"><Photo image={{direct:true,src:'hero/DSCF0114.jpg.webp',alt:'Bridal styling and beauty by Kabod Stylez',position:'center 25%'}} className="beauty-main"/><Photo image={{direct:true,src:'hero/DSCF0258.jpg.webp',alt:'Bridal elegance and preparation',position:'center 25%'}} className="beauty-small"/></div></div></section>}
function ServicePage({service,chooseService}){return <main id="main" className="detail-page"><div className="container"><a className="breadcrumb" href="#services"><ChevronLeft size={17}/> All services</a><div className="detail-hero"><div><div className="eyebrow">Services</div><h1>{service.title}</h1><p>{service.intro}</p>{service.second&&<p>{service.second}</p>}<button className="button" onClick={()=>chooseService(service.title)}>Enquire about this service <ArrowUpRight size={16}/></button></div>{service.secondaryImage?<div className="detail-images"><Photo image={service.image} className="detail-image"/><Photo image={service.secondaryImage} className="detail-image detail-image-secondary"/></div>:<Photo image={service.image} className="detail-image"/>}</div><div className="detail-body"><div className="detail-content">{service.groups.map(g=><section className="detail-group" key={g.heading}><h2>{g.heading}</h2><ul>{g.items.map((item,i)=><li key={i}><Check size={18}/><div>{Array.isArray(item)?<><strong>{item[0]}</strong><p>{item[1]}</p></>:<p>{item}</p>}</div></li>)}</ul></section>)}<p className="detail-closing">{service.closing}</p><button className="button" onClick={()=>chooseService(service.title)}>Plan your event</button></div><aside className="service-aside"><h3>Explore our services</h3>{serviceDetails.map(s=><a className={s.slug===service.slug?'current':''} key={s.slug} href={'#/services/'+s.slug}>{s.title}<ArrowRight size={15}/></a>)}</aside></div></div></main>}

function Gallery(){
 const [filter,setFilter]=useState('All'),[selected,setSelected]=useState(null);
 const items=portfolio.filter(item=>filter==='All'||item.category===filter);
 useEffect(()=>{if(!selected)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';const onKey=e=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',onKey);return()=>{document.body.style.overflow=old;window.removeEventListener('keydown',onKey)}},[selected]);
 return <section id="gallery" className="section gallery-section"><div className="container"><div className="gallery-top"><SectionHead label="Work" title="Selected celebrations" description="Real weddings, décor and behind-the-scenes moments from Kabod Stylez events."/><div className="filters" role="group" aria-label="Filter portfolio">{['All','Weddings','Décor','Behind the scenes'].map(v=><button className={filter===v?'selected':''} key={v} aria-pressed={filter===v} onClick={()=>setFilter(v)}>{v}</button>)}</div></div><div className="portfolio-grid">{items.map(item=><button className="portfolio-card" key={item.title} onClick={()=>setSelected(item)}><div className="portfolio-image"><Photo image={item.image}/><span className="gallery-open">{item.video?<Play size={19} fill="currentColor"/>:<ArrowUpRight size={19}/>}</span></div><div className="portfolio-meta"><small>{item.category}</small><h3>{item.title}</h3></div></button>)}</div></div>{selected&&<div className="lightbox media-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={()=>setSelected(null)}><button autoFocus className="lightbox-close icon-button" aria-label="Close preview" onClick={()=>setSelected(null)}><X/></button><div className="media-lightbox-content" onClick={e=>e.stopPropagation()}>{selected.video?<video src={selected.video} poster={selected.image.src} controls playsInline autoPlay preload="metadata"/>:<img src={selected.image.src} alt={selected.image.alt}/>}<h3>{selected.title}</h3></div></div>}</section>
}
function Testimonials(){
 const [active,setActive]=useState(null);
 useEffect(()=>{if(!active)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';const close=e=>{if(e.key==='Escape')setActive(null)};window.addEventListener('keydown',close);return()=>{document.body.style.overflow=old;window.removeEventListener('keydown',close)}},[active]);
 return <section className="section testimonials" id="testimonials"><div className="container"><div className="testimonials-inner"><div><SectionHead label="Client films" title="After the celebration" description="Couples and guests speaking after Kabod Stylez events."/><a href="#contact" className="text-link">Plan yours <ArrowRight size={16}/></a></div><div className="testimonial-grid">{testimonials.map(item=><button className="testimonial-card" key={item.title} onClick={()=>setActive(item)}><div className="testimonial-media"><Photo image={item.image}/><span className="testimonial-play"><Play fill="currentColor" size={20}/></span></div><h3>{item.title}</h3><span className="test-video-label">Watch video <ArrowUpRight size={14}/></span></button>)}</div></div></div>{active&&<div className="lightbox media-lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={()=>setActive(null)}><button autoFocus className="lightbox-close icon-button" aria-label="Close video" onClick={()=>setActive(null)}><X/></button><div className="media-lightbox-content" onClick={e=>e.stopPropagation()}><video src={active.video} poster={active.image.src} controls playsInline autoPlay preload="metadata"/><h3>{active.title}</h3></div></div>}</section>
}
function Packages({choosePackage}){return <section id="packages" className="section packages"><div className="container"><SectionHead label="Packages" title="The Signature. The Luxe. The Royal." description="Three levels of planning and styling. Custom quotes follow the brief." center/><div className="package-grid">{packages.map(p=><article key={p.name} className={'package '+(p.featured?'featured':'')}><h3>{p.name}</h3><p className="package-sub">{p.sub}</p><div className="package-divider"/><ul>{p.items.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul><button className={p.featured?'button gold':'button outline'} onClick={()=>choosePackage(p.name)}>Enquire about this package</button></article>)}</div><p className="package-note">Custom quotes are prepared around your event requirements.</p></div></section>}
function Contact({selection,setSelection,serviceSelection,setServiceSelection}){
 const [sent,setSent]=useState(false);
 const [guests,setGuests]=useState('');
 const [customGuests,setCustomGuests]=useState('');
 function submit(event){event.preventDefault();const data=new FormData(event.currentTarget);const guestCount=guests==='Please specify'?(customGuests.trim()||'To be confirmed'):(data.get('guests')||'To be confirmed');const message=['Hello Kabod Stylez! I would like to plan an event.','Name: '+data.get('name'),'Event: '+data.get('event'),'Guests: '+guestCount,'Service: '+(data.get('service')||'To be discussed'),'Package: '+(data.get('package')||'Not sure yet'),'Date: '+(data.get('date')||'To be confirmed'),'Details: '+(data.get('details')||'I would like to discuss my options.')].join('\n');window.open(whatsapp(message),'_blank','noopener,noreferrer');setSent(true);}
 return <section id="contact" className="section contact"><div className="container contact-grid"><div><SectionHead label="Contact" title="Tell us the date." description="Share the event, the place and the feeling you want. We will take it from there."/><div className="contact-links"><a href={'tel:+'+business.whatsapp}><Phone size={19}/><span><small>CALL US</small>{business.phone}</span></a><a href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={19}/><span><small>CHAT ON WHATSAPP</small>Send us a message</span></a><div><MapPin size={19}/><span><small>BASED IN</small>{business.location}</span></div><a href={business.instagram} target="_blank" rel="noreferrer"><Instagram size={19}/><span><small>FOLLOW US</small>@kabodstylez</span></a></div></div><form className="enquiry" onSubmit={submit}><h3>Tell us about your event</h3><label>Your name<input name="name" placeholder="Full name" required autoComplete="name"/></label><div className="form-grid"><label>Event type<select name="event" required defaultValue=""><option value="" disabled>Select an event</option><option>Wedding</option><option>Engagement</option><option>Birthday / family celebration</option><option>Corporate event</option><option>Bridal & lifestyle</option><option>Other</option></select></label><label>Event date<input type="date" name="date"/></label></div><label>Number of guests<select name="guests" value={guests} onChange={e=>setGuests(e.target.value)} required><option value="" disabled>Select guest count</option><option value="0-100">0-100</option><option value="100-200">100-200</option><option value="Please specify">Please specify</option></select></label>{guests==='Please specify'&&<label>Specify number of guests<input name="guestsCustom" type="text" inputMode="numeric" placeholder="Enter estimated number of guests" value={customGuests} onChange={e=>setCustomGuests(e.target.value)} required/></label>}<label>Service of interest<select name="service" value={serviceSelection} onChange={e=>setServiceSelection(e.target.value)}><option value="">Not sure yet</option>{serviceDetails.map(s=><option key={s.slug}>{s.title}</option>)}</select></label><label>Preferred package<select name="package" value={selection} onChange={e=>setSelection(e.target.value)}><option value="">Not sure yet</option>{packages.map(p=><option key={p.name}>{p.name}</option>)}</select></label><label>Anything else?<textarea rows="4" name="details" placeholder="Venue, theme, inspiration…"/></label><button className="button" type="submit">Continue on WhatsApp <MessageCircle size={18}/></button><p className="form-note" role="status">{sent?'Your enquiry is ready in WhatsApp. Review it and send when ready.':'Your details are not stored on this site.'}</p></form></div></section>
}
function Footer(){return <footer className="footer"><div className="container"><div className="footer-main"><div><Logo footer/><p>Your moments. Our masterpiece.</p></div><div className="footer-links">{nav.slice(1).map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</div><div className="footer-social"><a aria-label="Instagram" href={business.instagram} target="_blank" rel="noreferrer"><Instagram size={20}/></a><a aria-label="WhatsApp" href={whatsapp()} target="_blank" rel="noreferrer"><MessageCircle size={20}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Kabod Stylez. All rights reserved.</span><span>Lusaka, Zambia</span></div></div></footer>}
function App(){
 const [selection,setSelection]=useState(''),[serviceSelection,setServiceSelection]=useState(''),[hash,setHash]=useState(window.location.hash);
 const service=serviceDetails.find(s=>hash==='#/services/'+s.slug);
 useEffect(()=>{const onHash=()=>setHash(window.location.hash);window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash)},[]);
 useEffect(()=>{document.title=service?service.title+' | Kabod Stylez':'Kabod Stylez — Events & Lifestyle';requestAnimationFrame(()=>{if(service){window.scrollTo(0,0)}else{const target=document.getElementById(hash.replace('#','')||'home');target?.scrollIntoView({behavior:'instant',block:'start'})}})},[hash,service]);
 const choosePackage=name=>{setSelection(name);window.location.hash='#contact';document.getElementById('contact')?.scrollIntoView({behavior:'smooth'});};
 const chooseService=name=>{setServiceSelection(name);window.location.hash='#contact';};
 return <><a href="#main" className="skip">Skip to content</a><Header/>{service?<ServicePage service={service} chooseService={chooseService}/>:<main id="main"><Hero/><About/><Services/><Gallery/><Beauty/><Testimonials/><Packages choosePackage={choosePackage}/><Contact selection={selection} setSelection={setSelection} serviceSelection={serviceSelection} setServiceSelection={setServiceSelection}/></main>}<Footer/><a className="whatsapp-float" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Chat with Kabod Stylez on WhatsApp"><MessageCircle size={25}/></a></>
}
createRoot(document.getElementById('root')).render(<App/>);
