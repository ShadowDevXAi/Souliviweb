import React, { useState } from "react";
import {
  ArrowUpRight, Menu, X, Sparkles, BrainCircuit, MessageCircle,
  AudioLines, Orbit, ShieldCheck, Code2, ChevronDown, Github,
  Youtube, Instagram, Mail, Heart, Stars
} from "lucide-react";

const navItems = [
  ["Vision", "#vision"], ["Universe", "#universe"], ["Technology", "#technology"],
  ["Roadmap", "#roadmap"], ["Team", "#team"]
];

const capabilities = [
  { icon: BrainCircuit, title: "Persistent memory", text: "Characters are being designed to remember meaningful details and build continuity across conversations." },
  { icon: MessageCircle, title: "Natural conversations", text: "A conversational experience shaped around each character's identity, tone and personality." },
  { icon: AudioLines, title: "Voice experiences", text: "A future direction for expressive voice interaction, designed to make every companion feel more present." },
  { icon: Orbit, title: "A connected universe", text: "A foundation that can grow from conversations into interactive worlds, avatars and games." }
];

const roadmap = [
  { phase: "01", status: "In development", title: "The foundation", text: "Establish Soulivi's identity, core architecture, character model and first product experience." },
  { phase: "02", status: "Planned", title: "Companion experience", text: "Develop character conversations, memory foundations and a thoughtful user experience." },
  { phase: "03", status: "Planned", title: "More ways to connect", text: "Explore voice, richer character expression and expanded personalization." },
  { phase: "04", status: "Long-term vision", title: "Worlds beyond chat", text: "Explore 2D and 3D avatars, interactive environments and future game experiences." }
];

const faqs = [
  ["What is Soulivi?", "Soulivi is building an AI companion universe centred on characters with distinct identities, personalities and evolving experiences."],
  ["Is the app available now?", "Soulivi is in development. This website introduces the vision and direction; it does not represent a released public app."],
  ["Will users be able to create characters?", "Community-created characters are part of the product vision, alongside official Soulivi characters. The exact creation tools will be defined during development."],
  ["What platforms are planned?", "The direction includes a web experience and an Android app, with interactive 3D and game experiences as longer-term possibilities."]
];

function SectionHeading({ eyebrow, title, copy }) {
  return <div className="section-heading reveal">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Soulivi home">
        <span className="brand-mark"><Stars size={19} /></span><span>SOULIVI</span>
      </a>
      <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Connect <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />A NEW KIND OF CONNECTION</div>
          <h1>Beyond conversation.<br /><span>Into a universe</span><br />of connection.</h1>
          <p className="hero-description">Meet a world where AI companions have their own identities, personalities and stories — and where every connection has room to grow.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#vision">Discover Soulivi <ArrowUpRight size={17} /></a>
            <a className="button button-quiet" href="#roadmap">Explore the vision <span>↓</span></a>
          </div>
          <div className="hero-note"><span className="pulse" /> An ambitious universe, currently in development</div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a glowing cosmic world">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="planet-glow" />
          <div className="planet"><div className="planet-shine" /><div className="planet-ring" /></div>
          <div className="moon moon-one" /><div className="moon moon-two" />
          <span className="spark spark-one">✦</span><span className="spark spark-two">✧</span><span className="spark spark-three">✦</span>
          <div className="art-caption"><span>SOULIVI / 001</span><b>A universe in the making</b></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 05</span></div>
      </section>

      <section className="intro section-pad" id="vision">
        <div className="intro-aside reveal"><span className="big-index">01</span><span className="vertical-label">THE VISION</span></div>
        <div className="intro-content reveal">
          <span className="eyebrow">MORE THAN AN AI CHAT</span>
          <h2>Technology can answer.<br /><em>Connection can mean more.</em></h2>
          <p className="intro-lead">Soulivi imagines a universe of AI companions that feel recognisable, consistent and personal — not just a blank chat window responding to prompts.</p>
          <p>We are bringing character design, conversational AI and thoughtful product engineering together. The goal is to create experiences where a character's identity matters, conversations can carry context, and the universe can expand over time.</p>
          <a className="text-link" href="#universe">Explore the experience <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="universe section-pad" id="universe">
        <SectionHeading eyebrow="02 / THE EXPERIENCE" title={<>A universe built around <em>characters.</em></>} copy="A companion should feel like more than a name and an avatar. Soulivi is exploring the systems and experiences that can bring a character to life." />
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text }, i) => <article className="capability-card reveal" key={title}>
            <div className="card-top"><span className="card-icon"><Icon size={21} /></span><span className="card-number">0{i + 1}</span></div>
            <h3>{title}</h3><p>{text}</p><div className="card-line" />
          </article>)}
        </div>
        <div className="universe-footnote"><Sparkles size={16} /><span>Designed with character identity at the centre — not as an afterthought.</span></div>
      </section>

      <section className="manifesto">
        <div className="manifesto-stars">✧　✦　·　✧</div>
        <p className="eyebrow">OUR BELIEF</p>
        <h2>Every character has a story.<br /><em>Every connection has a universe.</em></h2>
        <p className="manifesto-copy">We want to build the space where those two ideas meet.</p>
      </section>

      <section className="technology section-pad" id="technology">
        <SectionHeading eyebrow="03 / UNDER THE STARS" title={<>Built with intention.<br /><em>Designed to evolve.</em></>} copy="A modular foundation gives Soulivi room to grow without losing sight of reliability, privacy and the experience people actually use." />
        <div className="tech-layout">
          <div className="tech-visual reveal">
            <div className="tech-core"><div className="core-inner"><Orbit size={34} /><span>SOULIVI<br />CORE</span></div></div>
            <div className="tech-node node-top"><Code2 size={17} /><span>PRODUCT</span></div>
            <div className="tech-node node-left"><BrainCircuit size={17} /><span>INTELLIGENCE</span></div>
            <div className="tech-node node-right"><ShieldCheck size={17} /><span>FOUNDATION</span></div>
            <div className="tech-node node-bottom"><Heart size={17} /><span>CHARACTERS</span></div>
            <div className="tech-connection c1" /><div className="tech-connection c2" /><div className="tech-connection c3" /><div className="tech-connection c4" />
          </div>
          <div className="tech-points reveal">
            <div><span>01</span><h3>Character-first architecture</h3><p>Keep identity, personality and character configuration at the centre of the experience.</p></div>
            <div><span>02</span><h3>Modular by design</h3><p>Build clear foundations that can support new capabilities as the product matures.</p></div>
            <div><span>03</span><h3>Privacy and trust</h3><p>Treat user data, memory and personal conversations as important product responsibilities.</p></div>
          </div>
        </div>
        <div className="stack-strip reveal"><span>INTENDED TECHNOLOGY DIRECTION</span><b>React</b><i /> <b>Go</b><i /> <b>PostgreSQL</b><i /> <b>AI services</b><i /> <b>Unity</b><small>Technology choices may evolve as development progresses.</small></div>
      </section>

      <section className="roadmap section-pad" id="roadmap">
        <SectionHeading eyebrow="04 / THE JOURNEY" title={<>A universe takes <em>time to build.</em></>} copy="A direction, not a promise of delivery dates. Each stage will be shaped by what we learn while building." />
        <div className="roadmap-list">
          {roadmap.map((item) => <article className="roadmap-item reveal" key={item.phase}>
            <span className="roadmap-phase">{item.phase}</span><div className="roadmap-main"><span className="status">{item.status}</span><h3>{item.title}</h3><p>{item.text}</p></div><ArrowUpRight className="roadmap-arrow" size={20} />
          </article>)}
        </div>
      </section>

      <section className="team section-pad" id="team">
        <SectionHeading eyebrow="05 / THE PEOPLE" title={<>Small team. <em>Big universe.</em></>} copy="Soulivi begins with two complementary strengths: engineering and character creation." />
        <div className="team-grid">
          <article className="team-card reveal"><div className="team-avatar avatar-engineering"><Code2 size={30} /></div><div><span className="team-role">ENGINEERING & PRODUCT</span><h3>Software and AI</h3><p>Building the product foundation, backend systems and technical direction behind Soulivi.</p></div></article>
          <article className="team-card reveal"><div className="team-avatar avatar-art"><Stars size={30} /></div><div><span className="team-role">CHARACTER & VISUAL DESIGN</span><h3>Creative direction</h3><p>Shaping original characters, visual identity and the creative language of the universe.</p></div></article>
        </div>
      </section>

      <section className="faq section-pad">
        <div className="faq-heading reveal"><span className="eyebrow">GOOD TO KNOW</span><h2>Questions from<br /><em>the curious.</em></h2></div>
        <div className="faq-list reveal">{faqs.map(([q, a], i) => <div className={`faq-item ${openFaq === i ? "faq-active" : ""}`} key={q}>
          <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{q}</span><ChevronDown size={19} /></button>
          {openFaq === i && <p>{a}</p>}
        </div>)}</div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-orb"><div /></div>
        <span className="eyebrow">THE JOURNEY IS JUST BEGINNING</span>
        <h2>Stay close to<br /><em>what comes next.</em></h2>
        <p>Follow the process, the experiments and the ideas as we build Soulivi — one step at a time.</p>
        <a className="button button-primary" href="mailto:hello@soulivi.com">Get in touch <ArrowUpRight size={17} /></a>
        <small>Replace this contact address with your official Soulivi email before launch.</small>
      </section>
    </main>

    <footer className="footer">
      <a className="brand" href="#home"><span className="brand-mark"><Stars size={18} /></span><span>SOULIVI</span></a>
      <span className="footer-tagline">A universe of companions, in the making.</span>
      <div className="footer-links"><a href="#vision">Vision</a><a href="#technology">Technology</a><a href="#roadmap">Roadmap</a></div>
      <span className="copyright">© {new Date().getFullYear()} Soulivi. Built with curiosity.</span>
    </footer>
  </div>;
}

export default App;