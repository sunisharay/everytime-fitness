"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Dumbbell,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  Sparkles,
  X,
  Calculator,
  Navigation,
} from "lucide-react";

// Add the gym's real address here to activate the Google Maps section.
const GYM_ADDRESS: string = "ADD_GYM_ADDRESS_HERE";

const programs = [
  { title: "Strength Training", image: "photo-1534438327276-14e5300c3a48", number: "01" },
  { title: "Muscle Building", image: "photo-1583454110551-21f2fa2afe61", number: "02" },
  { title: "Personal Training", image: "photo-1566241142559-40e1dab266c6", number: "03" },
  { title: "Cardio Training", image: "photo-1538805060514-97d9cc17730c", number: "04" },
  { title: "Functional Fitness", image: "photo-1518611012118-696072aa579a", number: "05" },
  { title: "Weight Management", image: "photo-1571019613454-1cb2f99b2d8b", number: "06" },
];

const trainers = [
  {
    name: "COACH NAME 01",
    role: "STRENGTH COACH",
    image: "https://images.unsplash.com/photo-1704223523565-be7a32bd6761?auto=format&fit=crop&w=900&q=85",
    number: "01",
  },
  {
    name: "COACH NAME 02",
    role: "PERSONAL TRAINER",
    image: "https://images.unsplash.com/photo-1645810809381-97f6fd2f7d10?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  {
    name: "COACH NAME 03",
    role: "FITNESS COACH",
    image: "https://images.unsplash.com/photo-1647098698065-27dfcc3a492a?auto=format&fit=crop&w=900&q=85",
    number: "03",
  },
];

const plans = [
  { name: "MONTHLY", duration: "01 MONTH", description: "A flexible start to your fitness journey." },
  { name: "QUARTERLY", duration: "03 MONTHS", description: "Build consistency and develop your routine.", featured: true },
  { name: "YEARLY", duration: "12 MONTHS", description: "Make fitness a long-term commitment." },
];

const navLinks = [
  ["HOME", "#home"],
  ["ABOUT", "#about"],
  ["PROGRAMS", "#programs"],
  ["TRAINERS", "#trainers"],
  ["MEMBERSHIP", "#membership"],
  ["CONTACT", "#contact"],
];

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#home" className={footer ? "footer-brand" : "brand"} aria-label="Everytime Fitness home">
      <img src="/everytime-logo.png" alt="Everytime Fitness emblem" className="brand-logo" />
      <span className="brand-lockup-copy">
        <strong>EVERYTIME</strong>
        <b>FITNESS</b>
        <small>STRONGER • FITTER • EVERYTIME</small>
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [bmiAge, setBmiAge] = useState("");
  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiWeight, setBmiWeight] = useState("");
  const [bmiResult, setBmiResult] = useState<{ kind: "adult"; value: number } | { kind: "minor" } | null>(null);
  const [bmiError, setBmiError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const whatsappNumber = "";

    if (!whatsappNumber) {
      setMessage("Please configure the gym WhatsApp number before accepting enquiries.");
      return;
    }

    const text = [
      "Hello Everytime Fitness!",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      `Interest: ${data.get("interest")}`,
      `Message: ${data.get("message")}`,
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setMessage("WhatsApp enquiry opened.");
  }

  function calculateBmi(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBmiError("");
    setBmiResult(null);

    const age = Number(bmiAge);
    const height = Number(bmiHeight);
    const weight = Number(bmiWeight);

    if (!Number.isFinite(age) || !Number.isFinite(height) || !Number.isFinite(weight) || age < 1 || height <= 0 || weight <= 0) {
      setBmiError("Please enter a valid age, height and weight.");
      return;
    }

    // BMI for people under 18 requires age- and sex-specific clinical interpretation.
    if (age < 18) {
      setBmiResult({ kind: "minor" });
      return;
    }

    const heightInMetres = height / 100;
    const value = weight / (heightInMetres * heightInMetres);
    setBmiResult({ kind: "adult", value: Number(value.toFixed(1)) });
  }

  const hasGymAddress = GYM_ADDRESS !== "ADD_GYM_ADDRESS_HERE" && GYM_ADDRESS.trim().length > 0;
  const mapQuery = encodeURIComponent(GYM_ADDRESS);
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <BrandLockup />
        <nav className="desktop-nav">
          {navLinks.map(([label, link]) => <a href={link} key={label}>{label}</a>)}
        </nav>
        <a href="#contact" className="nav-cta">JOIN NOW <ArrowUpRight size={17} /></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            {navLinks.map(([label, link]) => (
              <a href={link} key={label} onClick={() => setMenuOpen(false)}>{label} <ArrowUpRight size={17} /></a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-background" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="hero-tag"><span className="live-dot" /> YOUR JOURNEY STARTS HERE</div>
            <h1>PUSH YOUR<br />LIMITS.<br />BUILD YOUR<br /><span>LEGACY.</span></h1>
            <p className="hero-description">Discover your strength. Build consistency. Make every workout count at Everytime Fitness.</p>
            <div className="hero-buttons">
              <a href="#contact" className="button-primary">JOIN EVERYTIME <ArrowUpRight size={19} /></a>
              <a href="#programs" className="button-outline"><Play size={15} /> EXPLORE PROGRAMS</a>
            </div>
            <div className="hero-bottom-line"><span>STRENGTH. DISCIPLINE. PERFORMANCE.</span><span>EVERYTIME FITNESS</span></div>
          </motion.div>
        </div>
        <a href="#about" className="hero-scroll">SCROLL TO EXPLORE <ArrowRight size={16} /></a>
      </section>

      <div className="brand-strip"><span>STRENGTH</span><i>✳</i><span>DISCIPLINE</span><i>✳</i><span>ENERGY</span><i>✳</i><span>PERFORMANCE</span><i>✳</i><span>PROGRESS</span></div>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="about-image-wrap">
          <div className="about-image" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1100&q=85)" }} />
          <div className="image-caption"><Dumbbell size={19} /> MADE FOR YOUR NEXT LEVEL</div>
        </div>
        <div className="about-content">
          <div className="section-label"><span /> WHO WE ARE</div>
          <h2>BUILT ON<br /><span>STRENGTH.</span><br />DRIVEN BY<br />PURPOSE.</h2>
          <p>Everytime Fitness is about more than exercise. It is about building discipline, developing healthy habits and making progress one session at a time.</p>
          <p>Whether you are starting out or developing your training routine, discover a space to work towards your personal fitness goals.</p>
          <a href="#programs" className="text-link">DISCOVER OUR PROGRAMS <ArrowRight size={18} /></a>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section programs-section" id="programs">
        <div className="section-top">
          <div className="section-heading">
            <div className="section-label"><span /> TRAIN WITH PURPOSE</div>
            <h2>FIND YOUR <span>STRENGTH.</span></h2>
            <p>Explore different training approaches and find the one that matches your goals.</p>
          </div>
          <span className="side-note">01 — PROGRAMS</span>
        </div>
        <div className="program-grid">
          {programs.map((program, index) => (
            <motion.a href="#contact" className="program-card" key={program.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <div className="program-image" style={{ backgroundImage: `url(https://images.unsplash.com/${program.image}?w=850&q=80)` }} />
              <div className="program-shade" />
              <span className="program-number">{program.number}</span>
              <div className="program-info"><h3>{program.title}</h3><p>Train with purpose. Build your next level.</p><span className="program-link">EXPLORE <ArrowUpRight size={17} /></span></div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* STATEMENT */}
      <section className="statement-section">
        <div className="statement-background" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1800&q=85)" }} />
        <div className="statement-overlay" />
        <div className="statement-content">
          <div className="section-label"><span /> THE EVERYTIME MINDSET</div>
          <h2>NO SHORTCUTS.<br />JUST <span>PROGRESS.</span></h2>
          <p>Show up. Put in the work. Keep moving forward.</p>
          <a href="#contact" className="button-primary">START YOUR JOURNEY <ArrowUpRight size={18} /></a>
        </div>
      </section>

      {/* COACHES */}
      <section className="section trainers-section" id="trainers">
        <div className="section-top">
          <div className="section-heading">
            <div className="section-label"><span /> MEET THE TEAM</div>
            <h2>TRAIN WITH <span>EXPERTS.</span></h2>
            <p>Meet the coaching team and discover the people who can guide your fitness journey.</p>
          </div>
          <span className="side-note">02 — OUR COACHES</span>
        </div>
        <div className="trainer-grid">
          {trainers.map((trainer, index) => (
            <motion.article className="trainer-card" key={trainer.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
              <div className="trainer-image" style={{ backgroundImage: `url("${trainer.image}")`, backgroundPosition: "center top", backgroundSize: "cover" }}>
                <span className="demo-label">STOCK PHOTO</span>
                <span className="trainer-index">{trainer.number}</span>
              </div>
              <div className="trainer-info">
                <div><span>{trainer.role}</span><h3>{trainer.name}</h3><p className="trainer-description">Sample profile — replace with actual coach details.</p></div>
                <ArrowUpRight size={21} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PROGRESS */}
      <section className="progress-section">
        <div className="progress-copy">
          <div className="section-label"><span /> YOUR JOURNEY IS PERSONAL</div>
          <h2>EVERY STEP<br /><span>COUNTS.</span></h2>
          <p>Progress is built through consistency, determination and the small steps you take every day.</p>
          <a href="#contact" className="text-link">START YOUR JOURNEY <ArrowRight size={18} /></a>
        </div>
        <div className="progress-visual">
          <div className="progress-photo" />
          <div className="progress-stamp"><Sparkles size={23} /><strong>YOUR<br />NEXT LEVEL</strong><span>STARTS HERE</span></div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="section membership-section" id="membership">
        <div className="section-top">
          <div className="section-heading">
            <div className="section-label"><span /> MAKE THE COMMITMENT</div>
            <h2>YOUR FITNESS. <span>YOUR PLAN.</span></h2>
            <p>Contact us for membership prices, facilities and current offers.</p>
          </div>
          <span className="side-note">03 — MEMBERSHIP</span>
        </div>
        <div className="membership-grid">
          {plans.map((plan) => (
            <div className={`membership-card ${plan.featured ? "featured-plan" : ""}`} key={plan.name}>
              {plan.featured && <div className="popular-label">FEATURED OPTION</div>}
              <span className="plan-period">{plan.duration}</span>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <div className="plan-price">ENQUIRE <span>FOR PRICE</span></div>
              <div className="plan-divider" />
              <ul>
                <li><Check size={16} /> Membership details on enquiry</li>
                <li><Check size={16} /> Terms to be confirmed</li>
                <li><Check size={16} /> Facility access to be confirmed</li>
              </ul>
              <a href="#contact" className="plan-button">ENQUIRE NOW <ArrowUpRight size={17} /></a>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="section gallery-section" id="gallery">
        <div className="section-top">
          <div className="section-heading">
            <div className="section-label"><span /> INSIDE EVERYTIME</div>
            <h2>THE ENERGY. <span>THE SPACE.</span></h2>
            <p>Illustrative fitness photography. Actual gym photos can be added later.</p>
          </div>
          <span className="side-note">04 — GALLERY</span>
        </div>
        <div className="gallery-grid">
          {["photo-1534438327276-14e5300c3a48", "photo-1534258936925-c58bed479fcb", "photo-1583454110551-21f2fa2afe61", "photo-1579758629938-03607ccdbaba", "photo-1540497077202-7c8a3999166f"].map((photo, index) => (
            <a key={photo} href={`https://images.unsplash.com/${photo}?w=1200&q=85`} target="_blank" rel="noreferrer" className={`gallery-item gallery-${index + 1}`}>
              <div className="gallery-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${photo}?w=1000&q=85)` }} />
              <span>0{index + 1} <ArrowUpRight size={17} /></span>
            </a>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="testimonial-inner">
          <div className="section-label"><span /> COMMUNITY VOICES</div>
          <h2>REAL STORIES.<br /><span>REAL PEOPLE.</span></h2>
          <div className="quote-mark">“</div>
          <p>Genuine member testimonials will be added here with permission.</p>
          <div className="testimonial-credit">MEMBER STORIES COMING SOON</div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="contact-copy">
          <div className="section-label"><span /> TAKE THE FIRST STEP</div>
          <h2>READY TO<br /><span>BEGIN?</span></h2>
          <p>Tell us what you are looking for. Send an enquiry and start a conversation about your fitness goals.</p>
          <div className="contact-details">
            <div><Phone /><span><small>PHONE</small><strong>Contact details to be added</strong></span></div>
            <div><Mail /><span><small>EMAIL</small><strong>Email to be added</strong></span></div>
            <div><MapPin /><span><small>LOCATION</small><strong>{hasGymAddress ? GYM_ADDRESS : "Gym address to be added"}</strong></span></div>
            <div><Clock /><span><small>OPENING HOURS</small><strong>Hours to be confirmed</strong></span></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-header"><span>LET'S CONNECT</span><Dumbbell size={23} /></div>
          <h3>MAKE YOUR MOVE.</h3>
          <p>Fill in your details to begin your enquiry.</p>
          <div className="form-row">
            <label>YOUR NAME<input name="name" type="text" placeholder="Enter your name" required /></label>
            <label>EMAIL ADDRESS<input name="email" type="email" placeholder="Enter your email" required /></label>
          </div>
          <label>PHONE NUMBER<input name="phone" type="tel" placeholder="Enter your phone number" required /></label>
          <label>INTERESTED IN<select name="interest" defaultValue="" required><option value="" disabled>Select an option</option><option>Membership enquiry</option><option>Personal training</option><option>Strength training</option><option>General enquiry</option></select></label>
          <label>YOUR MESSAGE<textarea name="message" rows={4} placeholder="Tell us about your goals..." required /></label>
          <button type="submit" className="button-primary form-submit">SEND ENQUIRY <ArrowUpRight size={19} /></button>
          {message && <p className="form-status" role="status">{message}</p>}
        </form>
      </section>

      {/* BMI CALCULATOR */}
      <section className="fitness-tools section" id="bmi-calculator">
        <div className="tools-heading">
          <div className="section-label"><span /> FITNESS TOOLS</div>
          <h2>KNOW YOUR <span>NUMBERS.</span></h2>
          <p>Use this calculator for a general adult BMI estimate. It is not a diagnosis or a measure of fitness.</p>
        </div>

        <div className="tools-grid">
          <div className="bmi-card">
            <div className="tool-card-title"><Calculator size={23} /><span>BMI CALCULATOR</span></div>
            <form onSubmit={calculateBmi} className="bmi-form">
              <label>AGE (YEARS)<input type="number" min="1" max="120" value={bmiAge} onChange={(e) => setBmiAge(e.target.value)} placeholder="Enter age" required /></label>
              <label>HEIGHT (CM)<input type="number" min="1" max="250" step="0.1" value={bmiHeight} onChange={(e) => setBmiHeight(e.target.value)} placeholder="e.g. 170" required /></label>
              <label>WEIGHT (KG)<input type="number" min="1" max="500" step="0.1" value={bmiWeight} onChange={(e) => setBmiWeight(e.target.value)} placeholder="e.g. 70" required /></label>
              <button type="submit" className="button-primary bmi-button">CALCULATE BMI <ArrowRight size={17} /></button>
            </form>

            {bmiError && <p className="bmi-error" role="alert">{bmiError}</p>}
            {bmiResult?.kind === "adult" && (
              <div className="bmi-result" aria-live="polite">
                <span>YOUR ESTIMATED BMI</span>
                <strong>{bmiResult.value}</strong>
                <p>This is a screening estimate only. It does not diagnose health or measure strength, fitness or overall wellbeing.</p>
              </div>
            )}
            {bmiResult?.kind === "minor" && (
              <div className="bmi-result bmi-note" aria-live="polite">
                <strong>Personal interpretation needed</strong>
                <p>For people under 18, BMI needs age- and sex-specific growth-chart interpretation by a qualified healthcare professional. This calculator does not classify results for under-18s.</p>
              </div>
            )}
            <p className="bmi-disclaimer">BMI is a general screening tool and may not suit every person. Speak with a qualified healthcare professional for personal guidance.</p>
          </div>

          <div className="bmi-side-panel">
            <div className="bmi-side-image" />
            <div className="bmi-side-copy">
              <Sparkles size={25} />
              <h3>FITNESS IS MORE THAN A NUMBER.</h3>
              <p>Strength, energy, mobility, recovery and healthy habits all matter. Use this tool as general information, not as a target or judgement.</p>
              <a href="#contact" className="text-link">TALK TO OUR TEAM <ArrowRight size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* GYM LOCATION MAP */}
      <section className="location-section section" id="location">
        <div className="location-heading">
          <div>
            <div className="section-label"><span /> FIND YOUR WAY</div>
            <h2>VISIT <span>EVERYTIME.</span></h2>
            <p>Find our gym location and plan your visit.</p>
          </div>
          <MapPin size={42} />
        </div>

        <div className="location-content">
          <div className="location-details">
            <div className="location-icon"><MapPin size={25} /></div>
            <h3>OUR LOCATION</h3>
            {hasGymAddress ? (
              <>
                <p>{GYM_ADDRESS}</p>
                <a href={mapSearchUrl} target="_blank" rel="noreferrer" className="button-primary map-button">
                  GET DIRECTIONS <Navigation size={17} />
                </a>
              </>
            ) : (
              <p className="address-prompt">Gym address will appear here after the verified address is added to the project settings.</p>
            )}
            <span className="location-caption">EVERYTIME FITNESS · STRONGER • FITTER • EVERYTIME</span>
          </div>

          <div className="map-frame">
            {hasGymAddress ? (
              <iframe
                title="Everytime Fitness gym location map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder">
                <MapPin size={42} />
                <strong>MAP LOCATION NOT SET</strong>
                <p>Add the exact gym address in the GYM_ADDRESS setting at the top of this file.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <BrandLockup footer />
          <p>STRONGER • FITTER • EVERYTIME</p>
          <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={17} /></a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 EVERYTIME FITNESS. ALL RIGHTS RESERVED.</span>
          <span>STRENGTH. DISCIPLINE. PERFORMANCE.</span>
          <div className="social-icons"><span>INSTAGRAM</span><span>FACEBOOK</span><span>YOUTUBE</span></div>
        </div>
      </footer>

      <style jsx global>{`
        .brand-lockup-copy { display:flex; flex-direction:column; justify-content:center; gap:4px; min-width:0; }
        .brand-lockup-copy strong { font-size:16px; font-weight:900; letter-spacing:1px; line-height:1; color:#fff; white-space:nowrap; }
        .brand-lockup-copy b { color:#8cff00; font-size:16px; letter-spacing:3px; line-height:1; }
        .brand-lockup-copy small { color:#c8cbd0; font-size:7px; letter-spacing:1px; white-space:nowrap; margin-top:3px; }
        .navbar .brand, .footer .footer-brand { display:flex; align-items:center; gap:10px; width:auto; max-width:none; flex-shrink:0; }
        .navbar .brand-logo { width:62px !important; height:62px !important; flex:0 0 62px; object-fit:contain; }
        .footer .brand-logo { width:72px !important; height:72px !important; flex:0 0 72px; object-fit:contain; }
        .fitness-tools { background:#101210; }
        .tools-heading { max-width:760px; margin-bottom:45px; }
        .tools-heading h2, .location-heading h2 { font-size:clamp(38px,5vw,65px); font-weight:1000; line-height:1.05; margin:12px 0; }
        .tools-heading h2 span, .location-heading h2 span { color:#8cff00; }
        .tools-heading > p, .location-heading p { color:#aaa; font-size:14px; line-height:1.8; }
        .tools-grid { display:grid; grid-template-columns:1fr 1fr; gap:28px; align-items:stretch; }
        .bmi-card { background:#171917; border:1px solid #333; padding:32px; }
        .tool-card-title { display:flex; align-items:center; gap:12px; color:#8cff00; font-weight:900; letter-spacing:2px; font-size:13px; margin-bottom:25px; }
        .bmi-form { display:grid; grid-template-columns:1fr 1fr; gap:17px; }
        .bmi-form label { color:#ccc; font-size:10px; font-weight:900; letter-spacing:1px; }
        .bmi-form label:first-child { grid-column:1 / -1; }
        .bmi-form input { display:block; width:100%; margin-top:9px; padding:14px; color:#fff; background:#090b09; border:1px solid #393d39; outline:none; font-size:13px; }
        .bmi-form input:focus { border-color:#8cff00; }
        .bmi-button { grid-column:1 / -1; width:100%; }
        .bmi-error { margin-top:15px; color:#ff9b9b; font-size:12px; }
        .bmi-result { margin-top:22px; padding:20px; border-left:3px solid #8cff00; background:#0d1209; }
        .bmi-result > span { display:block; color:#8cff00; font-size:10px; font-weight:900; letter-spacing:2px; }
        .bmi-result > strong { display:block; color:#fff; font-size:42px; margin:6px 0; }
        .bmi-result p { color:#bbb; font-size:12px; line-height:1.7; }
        .bmi-note > strong { font-size:18px; }
        .bmi-disclaimer { color:#888; font-size:10px; line-height:1.7; margin-top:20px; }
        .bmi-side-panel { min-height:430px; position:relative; background:#080908; overflow:hidden; }
        .bmi-side-image { position:absolute; inset:0; background:url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1100&q=85') center/cover; opacity:.35; }
        .bmi-side-copy { position:relative; z-index:1; padding:38px; display:flex; flex-direction:column; align-items:flex-start; justify-content:flex-end; min-height:430px; background:linear-gradient(0deg,rgba(0,0,0,.96),rgba(0,0,0,.05)); }
        .bmi-side-copy svg { color:#8cff00; margin-bottom:18px; }
        .bmi-side-copy h3 { max-width:420px; font-size:32px; line-height:1.1; font-weight:1000; }
        .bmi-side-copy p { max-width:430px; margin-top:14px; color:#ccc; font-size:13px; line-height:1.8; }
        .location-section { background:#080908; }
        .location-heading { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-bottom:38px; }
        .location-heading > svg { color:#8cff00; flex-shrink:0; }
        .location-content { display:grid; grid-template-columns:.75fr 1.25fr; gap:25px; }
        .location-details { background:#151715; border:1px solid #303430; padding:35px; display:flex; flex-direction:column; align-items:flex-start; justify-content:center; }
        .location-icon { width:55px; height:55px; background:#8cff00; color:#080908; display:grid; place-items:center; margin-bottom:22px; }
        .location-details h3 { font-size:25px; font-weight:1000; }
        .location-details > p { color:#bbb; margin:14px 0 24px; font-size:13px; line-height:1.8; overflow-wrap:anywhere; }
        .location-details .address-prompt { color:#999; }
        .map-button { text-decoration:none; }
        .location-caption { color:#888; font-size:8px; letter-spacing:1.3px; margin-top:25px; line-height:1.7; }
        .map-frame { min-height:390px; border:1px solid #333; background:#151715; overflow:hidden; }
        .map-frame iframe { width:100%; height:100%; min-height:390px; border:0; display:block; filter:grayscale(.65) contrast(1.05); }
        .map-placeholder { min-height:390px; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:30px; color:#8cff00; background:radial-gradient(circle at center,#1b2412,#090b09 70%); }
        .map-placeholder strong { color:#fff; font-size:15px; letter-spacing:2px; margin-top:17px; }
        .map-placeholder p { max-width:360px; color:#aaa; font-size:12px; line-height:1.7; margin-top:10px; }
        @media(max-width:760px) {
          .navbar .brand-logo { width:52px !important; height:52px !important; flex-basis:52px; }
          .brand-lockup-copy strong, .brand-lockup-copy b { font-size:13px; }
          .brand-lockup-copy small { font-size:6px; letter-spacing:.5px; }
          .tools-grid, .location-content { grid-template-columns:1fr; }
          .bmi-card { padding:22px; }
          .bmi-side-panel, .bmi-side-copy { min-height:330px; }
          .location-details { padding:26px; }
          .map-frame, .map-frame iframe, .map-placeholder { min-height:320px; }
        }
        @media(max-width:420px) {
          .bmi-form { grid-template-columns:1fr; }
          .bmi-form label:first-child, .bmi-button { grid-column:auto; }
          .location-heading > svg { width:30px; }
        }
      `}</style>
    </main>
  );
}
