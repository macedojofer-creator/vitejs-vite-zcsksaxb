import { useState, useEffect } from "react";

/* ─────────────────────────────────────────────
   KRATHOS GLOBAL — DESIGN SYSTEM v2
   Palette: Deep Obsidian / Ember Gold / Platinum
   Fonts:   Playfair Display (display) + DM Sans (body)
───────────────────────────────────────────── */

const DS = {
  colors: {
    bg:        "#0C0C0C",
    surface:   "#141414",
    surface2:  "#1A1A1A",
    border:    "rgba(255,255,255,0.07)",
    borderHov: "rgba(212,175,92,0.35)",
    ember:     "#D4AF5C",
    emberLight:"#E8CC82",
    emberDim:  "rgba(212,175,92,0.10)",
    platinum:  "#E8E4DC",
    muted:     "#7A7670",
    white:     "#F5F3EF",
  },
  fonts: {
    display: "'Playfair Display', Georgia, serif",
    body:    "'DM Sans', system-ui, sans-serif",
  },
};

const css = {
  page: { fontFamily: DS.fonts.body, background: DS.colors.bg, color: DS.colors.platinum, overflowX: "hidden", minHeight: "100vh" },
  sectionPad: { padding: "7rem 6%" },
  sectionPadAlt: { padding: "7rem 6%", background: DS.colors.surface },
  label: { fontSize: "0.62rem", letterSpacing: "4px", textTransform: "uppercase", color: DS.colors.ember, display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "1.2rem" },
  displayTitle: { fontFamily: DS.fonts.display, fontWeight: 400, lineHeight: 1.1, color: DS.colors.white },
  divider: { width: 48, height: 1, background: `linear-gradient(90deg, ${DS.colors.ember}, transparent)`, margin: "1.5rem 0" },
  btnPrimary: { display: "inline-block", padding: "0.9rem 2.4rem", background: DS.colors.ember, color: DS.colors.bg, fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", border: "none", borderRadius: 2, cursor: "pointer", textDecoration: "none", transition: "background 0.25s, transform 0.25s" },
  btnGhost: { display: "inline-block", padding: "0.9rem 2.4rem", background: "transparent", color: DS.colors.ember, fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "2.5px", textTransform: "uppercase", border: "1px solid rgba(212,175,92,0.35)", borderRadius: 2, cursor: "pointer", textDecoration: "none", transition: "border-color 0.25s, background 0.25s" },
};

/* ── Reusable ── */
function SectionLabel({ children }) {
  return (
    <div style={css.label}>
      <span style={{ display: "block", width: 28, height: 1, background: DS.colors.ember }} />
      {children}
    </div>
  );
}
function Divider() { return <div style={css.divider} />; }

function Card({ children, style = {} }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: DS.colors.surface, border: `1px solid ${hov ? DS.colors.borderHov : DS.colors.border}`, borderRadius: 4, padding: "2.5rem", transition: "border-color 0.3s, transform 0.3s", transform: hov ? "translateY(-4px)" : "translateY(0)", position: "relative", overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: hov ? `linear-gradient(90deg, transparent, ${DS.colors.ember}, transparent)` : "transparent", transition: "background 0.3s" }} />
      {children}
    </div>
  );
}

function PrimaryBtn({ children, href, onClick, style = {} }) {
  const [hov, setHov] = useState(false);
  const p = { onMouseEnter: () => setHov(true), onMouseLeave: () => setHov(false), style: { ...css.btnPrimary, background: hov ? DS.colors.emberLight : DS.colors.ember, transform: hov ? "translateY(-2px)" : "none", ...style } };
  if (href) return <a href={href} {...p}>{children}</a>;
  return <button onClick={onClick} {...p}>{children}</button>;
}

function GhostBtn({ children, href, onClick, style = {} }) {
  const [hov, setHov] = useState(false);
  const p = { onMouseEnter: () => setHov(true), onMouseLeave: () => setHov(false), style: { ...css.btnGhost, borderColor: hov ? DS.colors.ember : "rgba(212,175,92,0.35)", background: hov ? DS.colors.emberDim : "transparent", ...style } };
  if (href) return <a href={href} {...p}>{children}</a>;
  return <button onClick={onClick} {...p}>{children}</button>;
}

/* ── Logo Mark ── */
function LogoMark({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <polygon points="14,3 26,24 2,24" stroke={DS.colors.ember} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
      <line x1="14" y1="10" x2="14" y2="19" stroke={DS.colors.ember} strokeWidth="1.2" />
      <line x1="9.5" y1="19" x2="18.5" y2="19" stroke={DS.colors.ember} strokeWidth="1.2" />
    </svg>
  );
}

/* ══════ NAVBAR ══════ */
const NAV_LINKS = [
  { label: "About",      id: "about" },
  { label: "Foundation", id: "foundation" },
  { label: "Services",   id: "services" },
  { label: "Investors",  id: "investors" },
  { label: "Contact",    id: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const scrollTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); };

  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "1.4rem 6%", display: "flex", justifyContent: "space-between", alignItems: "center", background: scrolled ? "rgba(12,12,12,0.97)" : "linear-gradient(to bottom,rgba(12,12,12,0.95),transparent)", borderBottom: `1px solid ${scrolled ? DS.colors.border : "transparent"}`, transition: "background 0.4s, border-color 0.4s", backdropFilter: scrolled ? "blur(12px)" : "none" }}>
      {/* Logo */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ fontFamily: DS.fonts.display, fontSize: "1.3rem", fontWeight: 600, color: DS.colors.ember, background: "none", border: "none", cursor: "pointer", letterSpacing: "2px", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <LogoMark size={22} />
        Krathos Global
      </button>

      <nav style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
        {NAV_LINKS.map(l => <NavLink key={l.id} onClick={() => scrollTo(l.id)}>{l.label}</NavLink>)}
        <PrimaryBtn onClick={() => scrollTo("contact")} style={{ padding: "0.65rem 1.6rem" }}>Inquire</PrimaryBtn>
      </nav>
    </header>
  );
}

function NavLink({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={onClick}
      style={{ background: "none", border: "none", cursor: "pointer", fontFamily: DS.fonts.body, fontSize: "0.68rem", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: hov ? DS.colors.ember : "rgba(232,228,220,0.65)", transition: "color 0.25s", padding: 0 }}>
      {children}
    </button>
  );
}

/* ══════ HERO ══════ */
function HeroSection() {
  return (
    <section style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 6% 8rem" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 80% 30%, rgba(212,175,92,0.06) 0%, transparent 60%), radial-gradient(ellipse 50% 70% at 10% 70%, rgba(20,20,20,0.9) 0%, transparent 65%), linear-gradient(155deg, #0C0C0C 0%, #161410 50%, #0C0C0C 100%)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(212,175,92,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,92,0.03) 1px, transparent 1px)", backgroundSize: "72px 72px", animation: "gridDrift 40s linear infinite" }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes gridDrift{from{background-position:0 0}to{background-position:72px 72px}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scrollPulse{0%,100%{opacity:0.3}50%{opacity:0.9}}
        *{box-sizing:border-box} html{scroll-behavior:smooth} body{margin:0}
        ::placeholder{color:rgba(122,118,112,0.7)}
        input,textarea{color-scheme:dark}
        @media(max-width:768px){
          .hero-h1{font-size:3rem!important}
          .two-col{grid-template-columns:1fr!important;gap:3rem!important}
          .stats-bar-grid{grid-template-columns:1fr 1fr!important}
          nav{display:none!important}
          .footer-inner{flex-direction:column;gap:1rem;text-align:center}
        }
      `}</style>

      <div style={{ position: "relative", animation: "fadeUp 1s ease 0.2s both" }}>
        <div style={{ ...css.label, marginBottom: "1.5rem" }}>
          <span style={{ width: 40, height: 1, background: DS.colors.ember, display: "block" }} />
          Founded 2014 · Texas, USA · West Africa Operations
        </div>
      </div>

      <h1 className="hero-h1" style={{ ...css.displayTitle, fontSize: "clamp(3.2rem,7vw,7rem)", maxWidth: 860, marginBottom: "2rem", position: "relative", animation: "fadeUp 1s ease 0.4s both" }}>
        Where Institutional<br />Capital Meets <em style={{ color: DS.colors.emberLight }}>Frontier Energy</em>
      </h1>

      <p style={{ fontSize: "0.95rem", fontWeight: 300, lineHeight: 1.9, color: "rgba(232,228,220,0.62)", maxWidth: 540, marginBottom: "3rem", position: "relative", animation: "fadeUp 1s ease 0.6s both" }}>
        Krathos Global structures high-value cross-border oil &amp; gas transactions, connecting U.S. institutional capital with West Africa's most dynamic energy opportunities — governed by American standards, executed at enterprise scale.
      </p>

      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", animation: "fadeUp 1s ease 0.8s both" }}>
        <PrimaryBtn href="#investors">Explore Opportunities</PrimaryBtn>
        <GhostBtn href="#foundation">Our Track Record</GhostBtn>
      </div>

      <div style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", opacity: 0.35, fontSize: "0.58rem", letterSpacing: "3px", textTransform: "uppercase", animation: "fadeIn 2s ease 1.5s both" }}>
        <div style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${DS.colors.ember}, transparent)`, animation: "scrollPulse 2.2s ease-in-out infinite" }} />
        Scroll
      </div>
    </section>
  );
}

/* ══════ STATS BAR ══════ */
function StatsBar() {
  const STATS = [
    { num: "2014", label: "Founded, Texas" },
    { num: "10+",  label: "Years of Execution" },
    { num: "3+",   label: "Countries Active" },
    { num: "100%", label: "Compliance Driven" },
  ];
  return (
    <div className="stats-bar-grid" style={{ background: DS.colors.surface, borderTop: `1px solid ${DS.colors.border}`, borderBottom: `1px solid ${DS.colors.border}`, padding: "3rem 6%", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2rem", textAlign: "center" }}>
      {STATS.map(s => (
        <div key={s.label}>
          <span style={{ fontFamily: DS.fonts.display, fontSize: "2.8rem", fontWeight: 400, color: DS.colors.ember, display: "block", lineHeight: 1, marginBottom: "0.5rem" }}>{s.num}</span>
          <span style={{ fontSize: "0.62rem", letterSpacing: "2px", textTransform: "uppercase", color: DS.colors.muted }}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ══════ ABOUT ══════ */
function AboutSection() {
  return (
    <section id="about" style={css.sectionPad}>
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
        <div>
          <SectionLabel>Who We Are</SectionLabel>
          <h2 style={{ ...css.displayTitle, fontSize: "clamp(2.2rem,4vw,3.5rem)", marginBottom: "1.8rem" }}>
            A Bridge Between<br /><em style={{ color: DS.colors.emberLight }}>Capital &amp; Resources</em>
          </h2>
          <Divider />
          <p style={{ fontSize: "0.9rem", lineHeight: 1.9, color: "rgba(232,228,220,0.65)", marginBottom: "1.2rem" }}>
            Krathos Global is a premier energy investment and exploration firm. Headquartered in Texas and registered in the United States, we are uniquely positioned to bridge the gap between robust American institutional capital and the vast, untapped energy reserves of West Africa.
          </p>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.9, color: "rgba(232,228,220,0.65)", marginBottom: "2rem" }}>
            We leverage international expertise, stringent operational standards, and deep regional relationships to identify, secure, and develop high-potential oil &amp; gas assets across the world's most dynamic energy corridors.
          </p>
          <GhostBtn href="#contact">Speak with Our Team</GhostBtn>
        </div>
        <div style={{ position: "relative" }}>
          <Card>
            <div style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>⚡</div>
            <h3 style={{ fontFamily: DS.fonts.display, fontSize: "1.6rem", fontWeight: 400, color: DS.colors.white, marginBottom: "1rem" }}>Our Mandate</h3>
            <p style={{ fontSize: "0.86rem", lineHeight: 1.85, color: DS.colors.muted }}>
              To unlock the full value potential of cross-border energy assets through disciplined investment, transparent governance, and world-class technical execution — delivering superior, risk-adjusted returns to our institutional and private partners.
            </p>
            <div style={{ position: "absolute", bottom: "-1.5rem", right: "-1.5rem", background: DS.colors.ember, color: DS.colors.bg, padding: "1.4rem", borderRadius: 4, textAlign: "center", fontWeight: 700 }}>
              <span style={{ fontFamily: DS.fonts.display, fontSize: "2.2rem", display: "block", lineHeight: 1 }}>10+</span>
              <span style={{ fontSize: "0.58rem", letterSpacing: "1.5px", textTransform: "uppercase" }}>Years Active</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ══════ FOUNDATION ══════ */
const TIMELINE = [
  { year: "2015", text: "LNG procurement collaboration supporting operations tied to BHP in Chile during regional supply constraints — demonstrating cross-continental execution under pressure." },
  { year: "2017", text: "Strategic insurance structuring partnership involving Lloyd's of London for Angolan energy operations — accessing institutional-grade risk frameworks across complex regulatory environments." },
  { year: "2021", text: "Brokered a deepwater exploration transaction in Equatorial Guinea involving Swiss Re and Lockton — a landmark transaction at the intersection of frontier energy markets and global institutional capital." },
];

function FoundationSection() {
  return (
    <section id="foundation" style={css.sectionPadAlt}>
      <div style={{ maxWidth: 820 }}>
        <SectionLabel>Our Foundation</SectionLabel>
        <h2 style={{ ...css.displayTitle, fontSize: "clamp(2.2rem,4vw,3.5rem)", marginBottom: "1.5rem" }}>
          Operating at the Intersection of<br /><em style={{ color: DS.colors.emberLight }}>Capital Markets &amp; Energy Infrastructure</em>
        </h2>
        <Divider />
        <p style={{ fontSize: "0.92rem", lineHeight: 1.9, color: "rgba(232,228,220,0.62)", marginBottom: "4rem" }}>
          Founded in 2014 in Texas, Krathos Global specializes in cross-border oil &amp; gas transactions, strategic partnerships, and investment structuring across the U.S. and West Africa.
        </p>
        <div style={{ position: "relative", paddingLeft: "3rem" }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: 1, height: "100%", background: `linear-gradient(to bottom, ${DS.colors.ember}, rgba(212,175,92,0.08))` }} />
          {TIMELINE.map((item, i) => (
            <div key={item.year} style={{ position: "relative", paddingBottom: i < TIMELINE.length - 1 ? "3.5rem" : 0, paddingLeft: "2rem" }}>
              <div style={{ position: "absolute", left: "-4px", top: 8, width: 9, height: 9, borderRadius: "50%", border: `2px solid ${DS.colors.ember}`, background: DS.colors.surface }} />
              <div style={{ fontFamily: DS.fonts.display, fontSize: "2rem", fontWeight: 400, color: DS.colors.ember, lineHeight: 1, marginBottom: "0.6rem" }}>{item.year}</div>
              <p style={{ fontSize: "0.88rem", lineHeight: 1.85, color: "rgba(232,228,220,0.65)", maxWidth: 600 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════ SERVICES ══════ */
const SERVICES = [
  { num: "01", title: "Investment Sourcing",    tag: "Enterprise & Institutional", desc: "Identifying high-value upstream and midstream energy opportunities across emerging and established markets. We surface assets that institutional frameworks, local intelligence, and sector depth uniquely position us to evaluate." },
  { num: "02", title: "Deal Structuring",       tag: "Corporate & Government",     desc: "Designing investment frameworks aligned with institutional capital requirements and risk profiles. From JV agreements to project finance instruments, we architect structures that satisfy rigorous compliance and yield expectations." },
  { num: "03", title: "Strategic Advisory",     tag: "Enterprise & Government",    desc: "Expert market entry guidance and risk positioning for complex cross-border transactions. Our advisory practice serves energy majors, sovereign wealth entities, and development finance institutions navigating frontier markets." },
  { num: "04", title: "Partnership Development",tag: "Corporations & Operators",   desc: "Connecting investors, operators, and government stakeholders across jurisdictions. We build the relational infrastructure for durable alliances that generate compound value across the full energy value chain." },
];

function ServicesSection() {
  return (
    <section id="services" style={css.sectionPad}>
      <div style={{ marginBottom: "4rem" }}>
        <SectionLabel>What We Do</SectionLabel>
        <h2 style={{ ...css.displayTitle, fontSize: "clamp(2.2rem,4vw,3.5rem)" }}>
          Four Pillars of<br /><em style={{ color: DS.colors.emberLight }}>Cross-Border Energy Execution</em>
        </h2>
      </div>
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {SERVICES.map(s => <ServiceCard key={s.num} {...s} />)}
      </div>
    </section>
  );
}

function ServiceCard({ num, title, tag, desc }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: DS.colors.surface, border: `1px solid ${hov ? DS.colors.borderHov : DS.colors.border}`, borderRadius: 4, padding: "2.5rem", transition: "border-color 0.3s, transform 0.3s", transform: hov ? "translateY(-4px)" : "none", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: hov ? `linear-gradient(90deg,transparent,${DS.colors.ember},transparent)` : "transparent", transition: "background 0.3s" }} />
      <div style={{ fontFamily: DS.fonts.display, fontSize: "3.5rem", fontWeight: 400, color: "rgba(212,175,92,0.12)", lineHeight: 1, marginBottom: "0.8rem" }}>{num}</div>
      <div style={{ fontSize: "0.6rem", letterSpacing: "2.5px", textTransform: "uppercase", color: DS.colors.ember, marginBottom: "0.8rem" }}>{tag}</div>
      <h3 style={{ fontFamily: DS.fonts.display, fontSize: "1.5rem", fontWeight: 400, color: DS.colors.white, marginBottom: "1rem" }}>{title}</h3>
      <p style={{ fontSize: "0.84rem", lineHeight: 1.85, color: DS.colors.muted }}>{desc}</p>
    </div>
  );
}

/* ══════ INVESTORS ══════ */
const CAPABILITIES = ["Access to emerging energy markets","Institutional-level partnerships","Proven transaction exposure","Cross-border execution capability","Regulatory & compliance navigation","Risk-adjusted structuring"];
const OPPS = [
  { title: "E&P Joint Ventures",        desc: "Exploration & Production partnerships with shared upside in proven and frontier blocks across West Africa." },
  { title: "Infrastructure Development",desc: "Midstream logistics, transport corridors, and critical energy infrastructure with long-term yield potential." },
  { title: "Transaction Advisory",      desc: "Structuring and brokering high-value cross-border transactions with institutional risk partners." },
  { title: "Transition Technologies",   desc: "Sustainable technologies integrated within oil & gas operations aligned with institutional ESG mandates." },
];

function InvestorsSection() {
  return (
    <section id="investors" style={css.sectionPadAlt}>
      <SectionLabel>For Investors</SectionLabel>
      <h2 style={{ ...css.displayTitle, fontSize: "clamp(2.2rem,4vw,3.5rem)", marginBottom: "1rem" }}>
        Institutional Access to<br /><em style={{ color: DS.colors.emberLight }}>Emerging Energy Markets</em>
      </h2>
      <Divider />
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", marginTop: "3rem", alignItems: "start" }}>
        <div>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.9, color: "rgba(232,228,220,0.65)", marginBottom: "2.5rem" }}>
            Krathos Global provides a rare combination of local market intelligence and institutional-grade execution, enabling qualified investors to access opportunities that would otherwise remain out of reach.
          </p>
          {CAPABILITIES.map(c => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.9rem" }}>
              <span style={{ width: 6, height: 6, background: DS.colors.ember, borderRadius: "50%", flexShrink: 0 }} />
              <span style={{ fontSize: "0.86rem", color: "rgba(232,228,220,0.75)" }}>{c}</span>
            </div>
          ))}
          <PrimaryBtn href="mailto:info@krathosglobal.com" style={{ marginTop: "2.5rem" }}>Request Investor Deck</PrimaryBtn>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {OPPS.map(o => (
            <div key={o.title} style={{ background: DS.colors.bg, border: `1px solid ${DS.colors.border}`, borderLeft: `3px solid ${DS.colors.ember}`, padding: "1.5rem 1.8rem", borderRadius: 2 }}>
              <div style={{ fontSize: "0.7rem", letterSpacing: "1.5px", textTransform: "uppercase", color: DS.colors.emberLight, marginBottom: "0.4rem", fontWeight: 600 }}>{o.title}</div>
              <p style={{ fontSize: "0.83rem", color: "rgba(232,228,220,0.62)", lineHeight: 1.65 }}>{o.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════ CONTACT ══════ */
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) { setStatus("err"); return; }
    const sub = encodeURIComponent(form.subject || "Inquiry — krathosglobal.com");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:info@krathosglobal.com?subject=${sub}&body=${body}`;
    setStatus("ok");
  };

  const inp = { width: "100%", padding: "0.9rem 1.2rem", background: "rgba(212,175,92,0.04)", border: "1px solid rgba(212,175,92,0.14)", borderRadius: 2, color: DS.colors.platinum, fontFamily: DS.fonts.body, fontSize: "0.85rem", outline: "none" };
  const lbl = { display: "block", fontSize: "0.6rem", letterSpacing: "2px", textTransform: "uppercase", color: DS.colors.muted, marginBottom: "0.6rem" };

  return (
    <section id="contact" style={css.sectionPad}>
      <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>
        <div>
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 style={{ ...css.displayTitle, fontSize: "clamp(2.2rem,4vw,3.5rem)", marginBottom: "1.8rem" }}>
            Explore <em style={{ color: DS.colors.emberLight }}>Synergies</em><br />With Us
          </h2>
          <Divider />
          <p style={{ fontSize: "0.88rem", lineHeight: 1.9, color: "rgba(232,228,220,0.6)", marginBottom: "2.5rem" }}>
            Our executive team is available to discuss investment opportunities, operational partnerships, and strategic collaborations across borders.
          </p>
          {[
            { icon: "✉", label: "Email",             value: "info@krathosglobal.com" },
            { icon: "◎", label: "Headquarters",      value: "Texas, United States of America" },
            { icon: "◉", label: "Field Operations",  value: "West Africa" },
            { icon: "◈", label: "Website",           value: "krathosglobal.com" },
          ].map(d => (
            <div key={d.label} style={{ display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1.2rem 1.5rem", marginBottom: "0.8rem", background: "rgba(212,175,92,0.04)", border: `1px solid ${DS.colors.border}`, borderRadius: 2 }}>
              <span style={{ color: DS.colors.ember, fontSize: "1.1rem", flexShrink: 0 }}>{d.icon}</span>
              <div>
                <strong style={{ display: "block", fontSize: "0.6rem", letterSpacing: "2px", textTransform: "uppercase", color: DS.colors.ember, marginBottom: "0.3rem" }}>{d.label}</strong>
                <span style={{ fontSize: "0.84rem", color: "rgba(232,228,220,0.7)" }}>{d.value}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: DS.colors.surface, border: `1px solid ${DS.colors.border}`, borderRadius: 4, padding: "3rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${DS.colors.ember}, transparent)` }} />
          <h3 style={{ fontFamily: DS.fonts.display, fontSize: "1.8rem", fontWeight: 400, color: DS.colors.white, marginBottom: "2rem" }}>Send us a Message</h3>
          {[
            { id: "name",    label: "Full Name",     type: "text",  ph: "Jane Smith" },
            { id: "email",   label: "Email Address", type: "email", ph: "jane@company.com" },
            { id: "subject", label: "Subject",       type: "text",  ph: "Investment Inquiry" },
          ].map(f => (
            <div key={f.id} style={{ marginBottom: "1.3rem" }}>
              <label style={lbl}>{f.label}</label>
              <input type={f.type} placeholder={f.ph} value={form[f.id]} onChange={e => setForm({ ...form, [f.id]: e.target.value })} style={inp} />
            </div>
          ))}
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={lbl}>Message</label>
            <textarea rows={4} placeholder="Tell us about your interest in Krathos Global…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ ...inp, resize: "vertical" }} />
          </div>
          <PrimaryBtn onClick={handleSend} style={{ width: "100%", textAlign: "center" }}>Send Message</PrimaryBtn>
          {status === "ok" && <div style={{ marginTop: "1rem", padding: "0.8rem 1rem", background: DS.colors.emberDim, border: "1px solid rgba(212,175,92,0.3)", borderRadius: 2, fontSize: "0.78rem", color: DS.colors.emberLight }}>Your email client is opening — please send the pre-filled message to complete your inquiry.</div>}
          {status === "err" && <div style={{ marginTop: "1rem", padding: "0.8rem 1rem", background: "rgba(200,80,80,0.08)", border: "1px solid rgba(200,80,80,0.3)", borderRadius: 2, fontSize: "0.78rem", color: "#e0a0a0" }}>Please fill in your name, email, and message before sending.</div>}
        </div>
      </div>
    </section>
  );
}

/* ══════ FOOTER ══════ */
function Footer() {
  return (
    <footer style={{ background: "#080808", borderTop: `1px solid ${DS.colors.border}`, padding: "2.8rem 6%" }}>
      <div className="footer-inner" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <LogoMark size={18} />
          <span style={{ fontFamily: DS.fonts.display, fontSize: "1.1rem", color: DS.colors.ember, letterSpacing: "2px" }}>KRATHOS GLOBAL</span>
        </div>
        <span style={{ fontSize: "0.68rem", color: DS.colors.muted, letterSpacing: "1px" }}>© 2026 Krathos Global. All Rights Reserved.</span>
        <span style={{ fontFamily: DS.fonts.display, fontSize: "0.78rem", color: DS.colors.muted, fontStyle: "italic" }}>Cross-Border Energy Capital &amp; Execution</span>
      </div>
    </footer>
  );
}

/* ══════ APP ══════ */
export default function App() {
  return (
    <div style={css.page}>
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <FoundationSection />
        <ServicesSection />
        <InvestorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
