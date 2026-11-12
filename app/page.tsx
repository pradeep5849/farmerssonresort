import { ArrowDownRight, ArrowRight, CalendarDays, ChevronRight, Instagram, Leaf, MapPin, Menu, Phone, Sparkles, Waves } from "lucide-react";

const experiences = [
  {number:"01",title:"Stay a little longer",tag:"THE STAY",description:"Unhurried mornings, restful evenings, and space to reconnect."},
  {number:"02",title:"Feel closer to nature",tag:"THE OUTDOORS",description:"Trade busy schedules for fresh air and a slower pace."},
  {number:"03",title:"Make memories together",tag:"THE MOMENTS",description:"A setting for the moments that matter most."}
];
const contact = {phone:"",whatsapp:""};
export default function Home(){
return <main>
  <header className="site-header">
    <a href="#home" className="brand" aria-label="Farmers Son Resort home"><span className="brand-mark"><Leaf size={23} strokeWidth={1.5}/></span><span>FARMERS SON <small>RESORT</small></span></a>
    <nav className="desktop-nav" aria-label="Main navigation"><a href="#about">Our Story</a><a href="#stays">Stay</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
    <a className="header-cta" href="#contact">Plan your stay <ArrowUpRightIcon/></a>
    <details className="mobile-nav"><summary aria-label="Open menu"><Menu size={23}/></summary><div><a href="#about">Our Story</a><a href="#stays">Stay</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div></details>
  </header>

  <section id="home" className="hero">
    <div className="hero-image" aria-hidden="true"/><div className="hero-shade"/>
    <div className="hero-content"><div className="eyebrow light"><span className="line"/> WELCOME TO FARMERS SON RESORT</div>
      <h1>Where nature<br/>feels like <em>home.</em></h1>
      <p>Leave the everyday behind. Find your own rhythm in a place made for slowing down and being together.</p>
      <div className="hero-actions"><a className="btn btn-gold" href="#contact">Explore your escape <ArrowRight size={17}/></a><a className="text-link" href="#about">Discover the resort <ArrowDownRight size={17}/></a></div>
    </div>
    <div className="hero-footer"><span>THE ART OF SLOW LIVING</span><span>SCROLL TO EXPLORE <span className="scroll-line"/></span></div>
  </section>

  <section id="about" className="intro section-pad"><div className="intro-side"><div className="eyebrow">01 / OUR STORY</div><div className="botanical"><Leaf size={65} strokeWidth={0.7}/></div></div><div className="intro-copy"><h2>A little closer to<br/><em>what matters.</em></h2><p>Some places ask you to do more. This one invites you to simply be. At Farmers Son Resort, the best moments are often the simplest — good company, open skies, and time that feels entirely your own.</p><a href="#experiences" className="underlined-link">Explore the experience <ArrowRight size={17}/></a></div></section>

  <section id="stays" className="stay-section section-pad"><div className="section-heading"><div><div className="eyebrow">02 / YOUR ESCAPE</div><h2>Stay in the <em>moment.</em></h2></div><p>A peaceful backdrop for an easy getaway. Explore the resort and find the right way to spend your time here.</p></div><div className="stay-feature"><div className="stay-visual"><div className="image-placeholder"><Leaf size={45} strokeWidth={0.8}/><span>RESORT PHOTOGRAPHY COMING SOON</span></div></div><div className="stay-info"><span className="eyebrow">AN INVITATION TO UNWIND</span><h3>Room to breathe.<br/>Time to belong.</h3><p>Whether you're planning a short break or a longer escape, we'll help you make it memorable.</p><a href="#contact" className="underlined-link">Enquire about your stay <ArrowRight size={17}/></a></div></div></section>

  <section id="experiences" className="experience-section section-pad"><div className="section-heading"><div><div className="eyebrow">03 / THE EXPERIENCE</div><h2>More than <em>a getaway.</em></h2></div><p>The best experiences don't need a packed itinerary. Just the right place, and the freedom to enjoy it.</p></div><div className="experience-grid">{experiences.map(item=><article className="experience-card" key={item.number}><div className="experience-top"><span>{item.number}</span><Sparkles size={22} strokeWidth={1}/></div><div><span className="eyebrow">{item.tag}</span><h3>{item.title}</h3><p>{item.description}</p></div><ArrowRight size={20}/></article>)}</div></section>

  <section className="quote-band"><span className="eyebrow light">A DIFFERENT KIND OF GETAWAY</span><p>Less rushing.<br/><em>More living.</em></p><Leaf size={50} strokeWidth={0.8}/></section>

  <section id="gallery" className="gallery-section section-pad"><div className="section-heading"><div><div className="eyebrow">04 / THE GALLERY</div><h2>A glimpse of <em>the good life.</em></h2></div><p>Real resort photography will be added here from your existing website's media library.</p></div><div className="gallery-grid"><div className="gallery-placeholder tall"><Waves size={35}/><span>THE RESORT</span></div><div className="gallery-placeholder"><Leaf size={35}/><span>NATURE</span></div><div className="gallery-placeholder"><Sparkles size={35}/><span>THE MOMENTS</span></div></div></section>

  <section id="contact" className="contact-section section-pad"><div className="contact-copy"><div className="eyebrow light">05 / COME STAY WITH US</div><h2>Your next chapter<br/><em>starts here.</em></h2><p>Ready to escape the ordinary? Get in touch and start planning your visit to Farmers Son Resort.</p><a className="btn btn-gold" href="mailto:hello@farmerssonresort.com?subject=Resort%20Enquiry">Send an enquiry <ArrowRight size={18}/></a><p className="contact-note">Contact details and direct booking integration will be confirmed before launch.</p></div><div className="contact-art"><div className="contact-circle"><Leaf size={105} strokeWidth={0.55}/></div></div></section>

  <footer className="footer"><div className="footer-top"><a href="#home" className="brand footer-brand"><span className="brand-mark"><Leaf size={23} strokeWidth={1.5}/></span><span>FARMERS SON <small>RESORT</small></span></a><p>A place to pause, reconnect, and feel at home in nature.</p><div className="footer-links"><a href="#about">Our Story</a><a href="#stays">Stay</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Farmers Son Resort</span><span>MADE FOR THE MOMENTS THAT MATTER</span><a href="#home">Back to top ↑</a></div></footer>
</main>
}
function ArrowUpRightIcon(){return <ArrowRight size={16} style={{transform:"rotate(-45deg)"}}/>}
