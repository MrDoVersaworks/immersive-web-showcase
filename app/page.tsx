"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, LockKeyhole, Sparkles } from "lucide-react";

const scenes = [
  { number: "01", title: "Where the forest breathes", place: "TROPICAL CANOPY", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=88", note: "A thousand lives, layered above the forest floor." },
  { number: "02", title: "A world beneath the surface", place: "OPEN OCEAN", image: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1800&q=88", note: "The blue frontier is full of unfamiliar forms." },
  { number: "03", title: "Life at the edge of everything", place: "ALPINE WILDERNESS", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=88", note: "Even the most distant places are alive with stories." },
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export default function Home() {
  const reduce = useReducedMotion();
  return <main className="atlas-landing">
    <header className="atlas-topbar">
      <Link href="/" className="atlas-wordmark"><span className="atlas-symbol">U</span><span>UNSEEN <b>ATLAS</b></span></Link>
      <span className="atlas-topline">A FIELD GUIDE TO THE LIVING WORLD</span>
      <Link href="/auth/sign-in" className="atlas-login">MEMBER ACCESS <ArrowUpRight size={14}/></Link>
    </header>

    <section className="atlas-opening">
      <div className="opening-image" aria-hidden="true"/>
      <div className="opening-shade"/>
      <div className="opening-content">
        <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="atlas-overline"><i/> AN ATLAS FOR THE CURIOUS · VOL. 01</span>
          <h1>The world is<br/>still <em>unseen.</em></h1>
          <p>Step beyond the familiar. Into hidden habitats, improbable adaptations, and the extraordinary lives unfolding just beyond our attention.</p>
          <div className="opening-actions"><Link href="/auth/sign-up" className="atlas-cta">Enter the atlas <ArrowUpRight size={17}/></Link><a href="#worlds" className="atlas-scroll">Follow the wonder <ArrowDown size={15}/></a></div>
        </motion.div>
      </div>
      <div className="opening-meta"><span>01° / THE BEGINNING</span><span>EARTH · OUR ONLY FIELD</span><span>SCROLL TO EXPLORE ↓</span></div>
      <div className="opening-orbit" aria-hidden="true"><span>OBSERVE</span><b>✳</b><span>WONDER</span><b>✳</b><span>DISCOVER</span></div>
    </section>

    <section className="atlas-manifesto">
      <div className="atlas-section-index">[ 01 — A DIFFERENT WAY OF LOOKING ]</div>
      <Reveal><p>There are worlds within this world.<br/><em>Most are waiting for someone to notice.</em></p></Reveal>
      <div className="manifesto-foot"><span>NOT A CHECKLIST OF SPECIES.</span><span>A REASON TO LOOK CLOSER.</span></div>
    </section>

    <section className="worlds-section" id="worlds">
      <div className="worlds-heading"><div><span className="atlas-overline dark"><i/> THE LIVING PLANET</span><h2>Three windows.<br/><em>Endless elsewhere.</em></h2></div><p>From tangled green canopies to the cold silence of high places, every habitat holds its own universe.</p></div>
      <div className="world-scenes">{scenes.map((scene, index) => <Reveal key={scene.number} delay={index * .08}><article className={`world-scene world-scene-${index + 1}`}><div className="world-photo" style={{ backgroundImage: `url('${scene.image}')` }}/><div className="world-vignette"/><div className="world-label"><span>{scene.number} / {scene.place}</span><ArrowUpRight size={18}/></div><div className="world-copy"><span>AN ECOSYSTEM IN MOTION</span><h3>{scene.title}</h3><p>{scene.note}</p></div></article></Reveal>)}</div>
      <div className="worlds-tail"><span>THE SURFACE IS ONLY THE BEGINNING</span><span>KEEP GOING ↘</span></div>
    </section>

    <section className="atlas-specimen">
      <div className="specimen-image"><div className="specimen-coordinate">FIELD PLATE 001<br/>CENTRAL AMERICA · CANOPY</div><div className="specimen-stamp">A CLOSER<br/><b>LOOK</b></div></div>
      <div className="specimen-copy"><span className="atlas-overline dark"><i/> A GLIMPSE FROM THE FIELD</span><span className="specimen-kicker">THE ART OF DISAPPEARING</span><h2>Some of nature’s<br/>greatest wonders<br/><em>are almost invisible.</em></h2><p>The glasswing butterfly moves through the rainforest with transparent wings — a delicate trick of light and structure. It is one small reminder that the extraordinary is often hiding in plain sight.</p><div className="specimen-rule"><span>GRETA OTO</span><span>LEPIDOPTERA · POLLINATOR</span></div><div className="specimen-lock"><LockKeyhole size={16}/><span>Explore complete species records inside the member atlas.</span></div></div>
    </section>

    <section className="atlas-threshold">
      <div className="threshold-glow"/>
      <span className="atlas-overline"><i/> YOUR FIELD JOURNAL AWAITS</span>
      <h2>Curiosity deserves<br/>a place to <em>live.</em></h2>
      <p>Build a private collection of discoveries. Explore the full field index, follow the details, and keep the lives and places that stay with you.</p>
      <div className="threshold-actions"><Link href="/auth/sign-up" className="atlas-cta light">Create your field journal <ArrowUpRight size={17}/></Link><Link href="/auth/sign-in" className="threshold-login">Already a member? Sign in <ArrowRight size={14}/></Link></div>
      <div className="threshold-bottom"><span><Compass size={14}/> THE MEMBER FIELD ATLAS</span><span><Sparkles size={14}/> BUILT FOR THE CURIOUS</span><span>EARTH · 2026</span></div>
    </section>

    <footer className="atlas-footer"><Link href="/" className="atlas-wordmark"><span className="atlas-symbol">U</span><span>UNSEEN <b>ATLAS</b></span></Link><span>A SMALL WINDOW INTO A VERY BIG WORLD.</span><span>© 2026 UNSEEN ATLAS</span></footer>
  </main>;
}
