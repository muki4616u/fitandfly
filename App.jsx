import React, { useState } from "react";
import "./App.css";

const programs = [
  { title: "Beginner Foundations", level: "BEGINNER", duration: "4 weeks", description: "Build the fundamentals with safe, guided bodyweight movements.", features: ["Movement basics", "Full-body sessions", "Progress tracking"], icon: "🌱" },
  { title: "Strength & Muscle", level: "ALL LEVELS", duration: "8 weeks", description: "Develop strength with progressive push, pull, core, and leg training.", features: ["Progressive overload", "Strength-focused", "Coach support"], icon: "💪" },
  { title: "Skills & Freestyle", level: "INTERMEDIATE", duration: "8 weeks", description: "Work toward handstands, muscle-ups, and controlled advanced skills.", features: ["Skill progressions", "Mobility drills", "Technique sessions"], icon: "⚡" },
];

const exercises = [
  { name: "Push-ups", group: "Chest · Triceps", level: "Beginner", tip: "Keep your body in a straight line and lower with control." },
  { name: "Bodyweight Squats", group: "Legs · Glutes", level: "Beginner", tip: "Keep your heels grounded and knees tracking over your toes." },
  { name: "Plank", group: "Core", level: "Beginner", tip: "Brace your core and avoid letting your hips sag." },
  { name: "Australian Rows", group: "Back · Biceps", level: "Beginner", tip: "Pull your chest toward the bar while keeping your body tight." },
  { name: "Lunges", group: "Legs · Balance", level: "Beginner", tip: "Take a steady step and keep your front knee aligned." },
  { name: "Dead Hang", group: "Grip · Shoulders", level: "Beginner", tip: "Use a secure bar and relax into a comfortable, pain-free hang." },
];

const faqs = [
  ["Is calisthenics suitable for beginners?", "Absolutely. Start with scaled movements, learn proper technique, and progress gradually at your own pace."],
  ["Can calisthenics help build muscle?", "Yes. Consistent training, challenging progressions, recovery, and good nutrition can help build muscle."],
  ["How many days per week should I train?", "Many beginners can start with 2–3 sessions per week, with rest or light activity between sessions."],
  ["Do I need gym equipment for calisthenics?", "Many exercises use only your bodyweight. A sturdy pull-up bar or resistance bands can expand your options."],
  ["Can calisthenics help with weight loss?", "It can support weight management when combined with regular activity and sustainable nutrition habits."],
  ["What is the difference between calisthenics and weight training?", "Calisthenics primarily uses bodyweight as resistance, while traditional weight training often uses external weights. Both can build strength."],
  ["How long does it take to learn advanced skills?", "It varies by skill, starting point, practice, and recovery. Focus on quality progress rather than a fixed deadline."],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSent, setBookingSent] = useState(false);
  const [exerciseFilter, setExerciseFilter] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const openBooking = (program = null) => {
    setSelectedProgram(program);
    setBookingSent(false);
    setBookingOpen(true);
  };

  const filteredExercises = exercises.filter((exercise) => exerciseFilter === "All" || exercise.group.includes(exerciseFilter));

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Fit and Fly home"><span className="brand-mark">F<span>+</span></span><span>FIT <b>AND FLY</b><small>CALISTHENICS</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Programs", "Benefits", "Exercises", "About", "FAQ"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <button className="nav-cta" onClick={() => { setMenuOpen(false); openBooking(); }}>Start Training ↗</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span className="pulse-dot" /> BODYWEIGHT. BIG POTENTIAL.</div>
            <h1>MASTER YOUR BODY.<br/><em>DEFY GRAVITY.</em></h1>
            <p className="hero-copy">Build real strength, control, and confidence. Your calisthenics journey starts with one move—and we’ll help you level up.</p>
            <div className="hero-actions"><button className="btn-primary" onClick={() => openBooking("Beginner Foundations")}>Start your journey <span>↗</span></button><a className="btn-text" href="#programs">Explore programs <span>↓</span></a></div>
            <div className="hero-stats"><div><strong>01</strong><span>YOUR BODY<br/>YOUR TOOL</span></div><div><strong>∞</strong><span>ROOM TO<br/>PROGRESS</span></div><div><strong>100%</strong><span>YOU SHOW<br/>UP</span></div></div>
          </div>
          <div className="hero-art" aria-label="Stylized athlete silhouette graphic">
            <div className="art-ring ring-one"></div><div className="art-ring ring-two"></div><div className="art-sun"></div>
            <div className="art-label label-top">STRENGTH / CONTROL / FREEDOM</div>
            <div className="athlete"><div className="head"></div><div className="torso"></div><div className="arm arm-left"></div><div className="arm arm-right"></div><div className="leg leg-left"></div><div className="leg leg-right"></div></div>
            <div className="art-floor"></div><div className="art-label label-bottom">FIT AND FLY® <span>MOVE DIFFERENT.</span></div>
            <div className="vertical-word">CALISTHENICS</div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"></span><span>EST. FOR YOUR NEXT LEVEL</span></div>
        </section>

        <section className="section programs-section" id="programs">
          <div className="section-head"><div><p className="eyebrow">TRAIN WITH PURPOSE</p><h2>FIND YOUR <em>LEVEL.</em></h2></div><p className="section-intro">A plan for every starting point. Build the foundation, develop strength, and unlock skills one step at a time.</p></div>
          <div className="program-grid">{programs.map((program, index) => <article className="program-card" key={program.title}><div className="card-top"><span className="program-icon">{program.icon}</span><span className="program-number">0{index + 1}</span></div><span className="level-tag">{program.level} · {program.duration}</span><h3>{program.title}</h3><p>{program.description}</p><ul>{program.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul><button className="card-link" onClick={() => openBooking(program.title)}>Choose program <span>↗</span></button></article>)}</div>
        </section>

        <section className="benefits-section" id="benefits"><div className="benefits-inner"><div className="benefits-copy"><p className="eyebrow">MORE THAN MUSCLE</p><h2>MOVE STRONG.<br/><em>LIVE FREE.</em></h2><p>Calisthenics is a practice in owning your movement. Every rep builds more than strength—it builds patience, body awareness, and belief in what you can do.</p><button className="btn-primary" onClick={() => openBooking()}>Train with us <span>↗</span></button></div><div className="benefit-list">{[["01","Functional strength","Build strength that supports everyday movement."],["02","Body control","Improve balance, coordination, and movement quality."],["03","Flexible training","Train with minimal equipment, indoors or outdoors."],["04","Progressive confidence","Celebrate small wins as your skills improve."]].map(([n,title,desc]) => <div className="benefit-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="benefit-arrow">↗</span></div>)}</div></div></section>

        <section className="section exercises-section" id="exercises"><div className="section-head"><div><p className="eyebrow">START WITH THE BASICS</p><h2>THE MOVES THAT <em>MATTER.</em></h2></div><p className="section-intro">Master foundational movements with controlled form. Choose a category to explore beginner-friendly exercises.</p></div><div className="filter-tabs">{["All","Chest","Legs","Core","Back","Grip"].map((filter) => <button className={exerciseFilter === filter ? "filter active" : "filter"} key={filter} onClick={() => setExerciseFilter(filter)}>{filter}</button>)}</div><div className="exercise-grid">{filteredExercises.map((exercise, i) => <article className="exercise-card" key={exercise.name}><div className="exercise-visual"><span className="exercise-count">0{i+1}</span><span className="exercise-symbol">{["↗","↓","▰","↔","⌁","○"][i % 6]}</span><span className="exercise-level">{exercise.level}</span></div><div className="exercise-info"><h3>{exercise.name}</h3><p className="exercise-group">{exercise.group}</p><p>{exercise.tip}</p></div></article>)}</div></section>

        <section className="about-section" id="about"><div className="about-visual"><div className="about-stamp">MOVE<br/>WITH<br/><b>INTENT</b></div><div className="about-lines"></div><span className="about-caption">YOUR JOURNEY. YOUR PACE.</span></div><div className="about-copy"><p className="eyebrow">THE FIT AND FLY WAY</p><h2>BUILT ON<br/><em>PROGRESS.</em></h2><p>We believe fitness should empower you—not intimidate you. Fit and Fly is here to make calisthenics approachable, purposeful, and rewarding for every body.</p><p>Our approach puts technique first, progress second, and consistency at the center. Whether you’re learning your first push-up or working toward your first muscle-up, your next level is within reach.</p><div className="about-values"><span>01 / DISCIPLINE</span><span>02 / COMMUNITY</span><span>03 / CONSISTENCY</span></div></div></section>

        <section className="faq-section" id="faq"><div className="faq-layout"><div><p className="eyebrow">GOOD QUESTIONS</p><h2>LET’S CLEAR<br/><em>THINGS UP.</em></h2><p className="faq-lead">New to calisthenics? Here are a few things people ask before they get started.</p><button className="btn-outline" onClick={() => openBooking()}>Ask a coach ↗</button></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={activeFaq === index ? "faq-item expanded" : "faq-item"} key={question}><button className="faq-question" onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} aria-expanded={activeFaq === index}><span>{question}</span><span className="faq-plus">{activeFaq === index ? "−" : "+"}</span></button>{activeFaq === index && <p className="faq-answer">{answer}</p>}</div>)}</div></div></section>

        <section className="cta-section"><div className="cta-orbit"></div><p className="eyebrow">YOUR NEXT REP STARTS HERE</p><h2>READY TO <em>RISE?</em></h2><p>Start where you are. Build what you can. Become what you imagine.</p><button className="btn-primary" onClick={() => openBooking("Beginner Foundations")}>Let’s get moving <span>↗</span></button></section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">F<span>+</span></span><span>FIT <b>AND FLY</b><small>CALISTHENICS</small></span></a><p>Master your body. Defy gravity.</p><div className="footer-links"><a href="#programs">Programs</a><a href="#exercises">Exercises</a><a href="#faq">FAQ</a><a href="#home">Back to top ↑</a></div><small className="copyright">© {new Date().getFullYear()} FIT AND FLY. KEEP MOVING.</small></footer>

      {bookingOpen && <div className="modal-backdrop" onClick={() => setBookingOpen(false)}><div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Close modal">×</button>{bookingSent ? <div className="success-state"><span>✓</span><h2>YOU’RE ON<br/><em>YOUR WAY.</em></h2><p>Your demo request is captured in this UI. Connect a backend or form service to receive submissions.</p><button className="btn-primary" onClick={() => setBookingOpen(false)}>Done</button></div> : <><p className="eyebrow">TAKE THE FIRST STEP</p><h2 id="booking-title">BOOK A <em>FREE DEMO.</em></h2><p className="modal-intro">Tell us a little about yourself and we’ll help you find your starting point.</p><form onSubmit={(e) => { e.preventDefault(); setBookingSent(true); }}><label>YOUR NAME<input required placeholder="Enter your name" /></label><label>EMAIL ADDRESS<input required type="email" placeholder="you@example.com" /></label><label>PROGRAM<select defaultValue={selectedProgram || ""} required><option value="" disabled>Select a program</option>{programs.map((p) => <option key={p.title}>{p.title}</option>)}</select></label><label>YOUR EXPERIENCE<select defaultValue="Beginner"><option>Beginner</option><option>Some experience</option><option>Intermediate</option></select></label><button className="btn-primary form-submit" type="submit">Request demo <span>↗</span></button></form></>}</div></div>}
    </div>
  );
}

export default App;