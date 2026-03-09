import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Cloud, RefreshCw, Zap, Bug, GitCommit, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- NAVBAR ---
const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav 
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full px-6 py-3 flex items-center gap-8 text-sm font-medium bg-transparent text-primary"
      style={{ transitionProperty: 'background-color, backdrop-filter, border-color, box-shadow' }}
    >
      <style>{`
        .nav-scrolled {
          background-color: rgba(255, 255, 255, 0.8) !important;
          backdrop-filter: blur(16px) !important;
          border: 1px solid rgba(226, 232, 240, 1) !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03) !important;
        }
      `}</style>
      <div className="font-display font-bold tracking-tight text-lg">Trace.</div>
      <div className="hidden md:flex items-center gap-6">
        <a href="#features" className="hover:text-accent transition-colors">Features</a>
        <a href="#philosophy" className="hover:text-accent transition-colors">Philosophy</a>
        <a href="#protocol" className="hover:text-accent transition-colors">Protocol</a>
      </div>
      <button className="btn-magnetic bg-primary text-white px-5 py-2 rounded-full flex items-center gap-2 hover:bg-accent transition-colors group">
        <span>Join Waitlist</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </nav>
  );
};

// --- BACKGROUND ANIMATION ---
const TracingGrid = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal tracers
      gsap.utils.toArray('.tracer-h').forEach((tracer) => {
        gsap.fromTo(tracer, 
          { x: '-100vw' }, 
          { 
            x: '100vw', 
            duration: gsap.utils.random(4, 10), 
            repeat: -1, 
            ease: 'none', 
            delay: gsap.utils.random(0, 5) 
          }
        );
      });
      // Vertical tracers
      gsap.utils.toArray('.tracer-v').forEach((tracer) => {
        gsap.fromTo(tracer, 
          { y: '-100vh' }, 
          { 
            y: '100vh', 
            duration: gsap.utils.random(4, 10), 
            repeat: -1, 
            ease: 'none', 
            delay: gsap.utils.random(0, 5) 
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-background">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)'
        }}
      ></div>

      {/* Tracers container with mask */}
      <div 
        className="absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)'
        }}
      >
        {/* H Tracers - align to 40px grid */}
        <div className="tracer-h absolute top-[80px] left-0 w-[300px] h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-h absolute top-[240px] left-0 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-h absolute top-[440px] left-0 w-[200px] h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-h absolute top-[600px] left-0 w-[500px] h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-h absolute top-[760px] left-0 w-[300px] h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />

        {/* V Tracers - align to 40px grid */}
        <div className="tracer-v absolute left-[120px] top-0 h-[400px] w-[1px] bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-v absolute left-[360px] top-0 h-[300px] w-[1px] bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-v absolute left-[680px] top-0 h-[500px] w-[1px] bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-v absolute left-[920px] top-0 h-[200px] w-[1px] bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
        <div className="tracer-v absolute left-[1240px] top-0 h-[400px] w-[1px] bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_8px_#0066FF] opacity-80" />
      </div>
    </div>
  );
};

// --- HERO ---
const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-element', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-[100dvh] flex items-center justify-start pb-24 md:pb-32 px-6 md:px-16 overflow-hidden bg-background">
      <TracingGrid />
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:w-2/3 lg:w-1/2 gap-6 mt-20">
        <p className="hero-element font-mono text-accent uppercase tracking-widest text-sm font-semibold">
          AI Coding Assistant
        </p>
        <h1 className="hero-element flex flex-col gap-1">
          <span className="font-sans font-medium text-2xl md:text-4xl text-primary/80 tracking-tight">Trace is the</span>
          <span className="font-display font-bold text-6xl md:text-8xl lg:text-[7rem] leading-[0.85] tracking-tighter">
            Command<br/>Center.
          </span>
        </h1>
        <p className="hero-element font-sans text-lg md:text-xl text-primary/70 max-w-xl mt-4 leading-relaxed">
          Fix production from your phone. Debug, modify, test, and deploy codebases autonomously.
        </p>
        <div className="hero-element mt-6 flex flex-col sm:flex-row items-center gap-4">
          <button className="btn-magnetic w-full sm:w-auto bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-accentHover transition-colors flex items-center justify-center gap-2">
            Get Early Access
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="font-mono text-xs text-muted">No laptop required.</p>
        </div>
      </div>
    </section>
  );
};

// --- FEATURES ---
const DiagnosticShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, title: 'Secure Sandbox', desc: 'Isolated cloud container for your repo.', icon: <Cloud className="w-5 h-5 text-accent"/> },
    { id: 2, title: 'Reproducible Builds', desc: 'Identical environments every time.', icon: <RefreshCw className="w-5 h-5 text-accent"/> },
    { id: 3, title: 'Zero Local Setup', desc: 'No SDKs or dependencies required.', icon: <Zap className="w-5 h-5 text-accent"/> }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-48 flex items-center justify-center mt-6 mb-2">
      {cards.map((card, index) => {
        const yOffset = index * 12;
        const scale = 1 - index * 0.05;
        const opacity = 1 - index * 0.3;
        
        return (
          <div 
            key={card.id}
            className="absolute w-full max-w-[280px] bg-surface border border-border rounded-[1.5rem] p-5 shadow-sm transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{
              transform: `translateY(${yOffset}px) scale(${scale})`,
              opacity: opacity,
              zIndex: 10 - index
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-background rounded-full">{card.icon}</div>
              <h4 className="font-display font-semibold text-[15px]">{card.title}</h4>
            </div>
            <p className="text-sm text-muted font-sans ml-11">{card.desc}</p>
          </div>
        );
      })}
    </div>
  );
};

const TelemetryTypewriter = () => {
  const fullText = "> Analyzing webhook failure...\n> Null pointer exception found.\n> Writing patch...\n> Running test suite...\n> Tests failed. Retrying...\n> Tests passed.";
  const [text, setText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        setTimeout(() => { i = 0; }, 4000);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4 px-2">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
        <span className="font-mono text-xs font-semibold text-muted tracking-wider uppercase">Live Feed</span>
      </div>
      <div className="flex-1 bg-primary text-white p-5 rounded-[1.5rem] overflow-hidden shadow-sm flex flex-col justify-end">
        <pre className="font-mono text-[13px] leading-relaxed text-slate-300 whitespace-pre-wrap">
          {text}<span className="inline-block w-2 h-4 bg-accent align-middle ml-1 animate-pulse"></span>
        </pre>
      </div>
    </div>
  );
};

const CursorScheduler = () => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const buttonRef = useRef(null);
  const targetDayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      gsap.set(cursorRef.current, { x: 0, y: 50, opacity: 0 });
      gsap.set(targetDayRef.current, { backgroundColor: 'transparent', color: 'inherit' });
      gsap.set(buttonRef.current, { scale: 1 });

      tl.to(cursorRef.current, { opacity: 1, duration: 0.3 })
        .to(cursorRef.current, { x: 140, y: -20, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
        .to(targetDayRef.current, { backgroundColor: '#0066FF', color: 'white', duration: 0.2 }, "<")
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { x: 200, y: 70, duration: 1, ease: "power2.inOut", delay: 0.2 })
        .to(cursorRef.current, { scale: 0.9, duration: 0.1 })
        .to(buttonRef.current, { scale: 0.95, duration: 0.1 }, "<")
        .to(buttonRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1 }, "<")
        .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const days = ['S','M','T','W','T','F','S'];

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col justify-center items-center mt-4">
      <div className="w-full max-w-[260px]">
        <div className="flex justify-between mb-8 px-2">
          {days.map((d, i) => (
            <div 
              key={i} 
              ref={i === 4 ? targetDayRef : null}
              className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm border border-transparent transition-colors"
            >
              {d}
            </div>
          ))}
        </div>
        <div className="flex justify-end pr-2">
          <button ref={buttonRef} className="bg-primary text-white px-4 py-2 rounded-full text-xs font-medium font-sans flex items-center gap-2">
            <Zap className="w-3 h-3 text-accent" />
            Deploy Now
          </button>
        </div>
      </div>
      <div ref={cursorRef} className="absolute left-10 top-1/2 z-20 pointer-events-none drop-shadow-md">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.5 3.21V20.8C5.5 21.46 6.27 21.82 6.78 21.4L11.43 17.2C11.66 16.99 11.97 16.89 12.28 16.89H18.5C19.21 16.89 19.59 16.06 19.12 15.53L6.34 2.65C5.87 2.11 5.5 2.45 5.5 3.21Z" fill="white" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
};

const Features = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-32 px-6 md:px-16 max-w-7xl mx-auto w-full">
      <div className="mb-16">
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">Capabilities.</h2>
        <p className="font-sans text-muted mt-4 max-w-md text-lg">
          The power of an entire engineering team, accessible from anywhere.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="feature-card bg-surface rounded-[2rem] p-8 shadow-sm border border-border flex flex-col hover:shadow-md transition-shadow">
          <h3 className="font-display font-bold text-2xl mb-2">Cloud Execution</h3>
          <p className="font-sans text-muted text-sm leading-relaxed mb-6">
            Agent tasks run in instantly provisioned cloud sandboxes. No local environment required.
          </p>
          <div className="flex-1 flex flex-col justify-end">
            <DiagnosticShuffler />
          </div>
        </div>
        <div className="feature-card bg-surface rounded-[2rem] p-8 shadow-sm border border-border flex flex-col hover:shadow-md transition-shadow">
          <h3 className="font-display font-bold text-2xl mb-2">Autonomous Retry</h3>
          <p className="font-sans text-muted text-sm leading-relaxed mb-6">
            Trace writes patches, runs your tests, analyzes failures, and retries automatically until success.
          </p>
          <div className="flex-1 min-h-[220px]">
            <TelemetryTypewriter />
          </div>
        </div>
        <div className="feature-card bg-surface rounded-[2rem] p-8 shadow-sm border border-border flex flex-col hover:shadow-md transition-shadow">
          <h3 className="font-display font-bold text-2xl mb-2">One-tap Deploy</h3>
          <p className="font-sans text-muted text-sm leading-relaxed mb-6">
            Review the final diff and deploy directly to Vercel, AWS, or Railway from your phone.
          </p>
          <div className="flex-1 bg-background rounded-[1.5rem] border border-border/50 overflow-hidden relative">
            <CursorScheduler />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- PHILOSOPHY ---
const Philosophy = () => {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const splitText = (el) => {
        const text = el.innerText;
        el.innerHTML = '';
        text.split(' ').forEach((word) => {
          const span = document.createElement('span');
          span.style.display = 'inline-block';
          span.style.overflow = 'hidden';
          span.style.verticalAlign = 'bottom';
          span.innerHTML = `<span class="word-inner block translate-y-[120%]">${word}&nbsp;</span>`;
          el.appendChild(span);
        });
      };

      if (text1Ref.current) splitText(text1Ref.current);
      if (text2Ref.current) splitText(text2Ref.current);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'bottom 80%',
          toggleActions: 'play none none reverse'
        }
      });

      tl.to('.word-inner', {
        y: 0,
        duration: 1,
        stagger: 0.04,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={containerRef} className="py-40 px-6 md:px-16 bg-primary text-white relative overflow-hidden rounded-[3rem] mx-2 md:mx-6 w-[calc(100%-1rem)] md:w-[calc(100%-3rem)] my-24">
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80" 
          alt="texture" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-12">
        <p ref={text1Ref} className="font-sans text-xl md:text-3xl text-slate-400 font-medium tracking-tight">
          Most mobile tools focus on remote terminals.
        </p>
        <h2 ref={text2Ref} className="font-display font-bold text-5xl md:text-7xl lg:text-[6rem] leading-[1.1] tracking-tighter">
          We focus on autonomous AI execution.
        </h2>
      </div>
    </section>
  );
};

// --- PROTOCOL ---
const Protocol = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        
        gsap.to(card, {
          scrollTrigger: {
            trigger: cards[i + 1],
            start: 'top bottom',
            end: 'top top+=100',
            scrub: true,
          },
          scale: 0.9,
          opacity: 0.3,
          filter: 'blur(20px)',
          ease: 'none'
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    { num: '01', title: 'Issue Detected', desc: 'Receive bug report or failing tests on your phone.', icon: 'bug' },
    { num: '02', title: 'Agent Engaged', desc: 'Trace investigates, writes patches, and runs tests autonomously.', icon: 'commit' },
    { num: '03', title: 'Patch Deployed', desc: 'Review the fix and one-tap deploy to production.', icon: 'rocket' }
  ];

  return (
    <section id="protocol" ref={containerRef} className="py-24 px-6 md:px-16 max-w-5xl mx-auto w-full relative">
      <div className="mb-24 text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">The Protocol.</h2>
        <p className="font-sans text-muted mt-4 text-lg">How it works under the hood.</p>
      </div>

      <div className="relative w-full flex flex-col gap-8 pb-32">
        {steps.map((step, i) => (
          <div 
            key={i} 
            className="protocol-card w-full h-[60vh] min-h-[400px] sticky bg-surface border border-border shadow-sm rounded-[3rem] p-10 md:p-16 flex flex-col justify-between origin-top"
            style={{ top: '6rem' }}
          >
            <div className="flex justify-between items-start">
              <span className="font-mono text-accent text-2xl font-bold">{step.num}</span>
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center">
                {step.icon === 'bug' && <Bug className="text-accent w-8 h-8" />}
                {step.icon === 'commit' && <GitCommit className="text-accent w-8 h-8" />}
                {step.icon === 'rocket' && <Rocket className="text-accent w-8 h-8" />}
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold text-4xl md:text-6xl mb-6">{step.title}</h3>
              <p className="font-sans text-muted text-xl md:text-2xl max-w-xl leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- CTA ---
const CTA = () => {
  return (
    <section className="py-24 px-6 md:px-16 max-w-5xl mx-auto w-full text-center">
      <div className="bg-surface border border-border shadow-sm rounded-[3rem] p-16 md:p-24 flex flex-col items-center">
        <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-6">
          The future is mobile.
        </h2>
        <p className="font-sans text-muted text-xl max-w-xl mb-10">
          Stop rushing back to your laptop. Get early access to the only mobile agent capable of true autonomous execution.
        </p>
        <button className="btn-magnetic bg-accent text-white px-10 py-5 rounded-full font-medium text-xl hover:bg-accentHover transition-colors flex items-center gap-3">
          Join the Waitlist
          <Rocket className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer = () => {
  return (
    <footer className="bg-primary text-white rounded-t-[4rem] mt-12 pt-24 pb-12 px-6 md:px-16 w-full relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2">
          <div className="font-display font-bold tracking-tight text-3xl mb-4">Trace.</div>
          <p className="font-sans text-slate-400 max-w-sm leading-relaxed">
            The AI coding assistant that lives on your phone. Debug, modify, test, and deploy codebases autonomously.
          </p>
        </div>
        <div>
          <h4 className="font-mono text-sm uppercase tracking-widest text-slate-500 mb-6">Platform</h4>
          <ul className="flex flex-col gap-4 font-sans text-slate-300">
            <li><a href="#features" className="hover:text-accent transition-colors">Features</a></li>
            <li><a href="#protocol" className="hover:text-accent transition-colors">Protocol</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Integrations</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-sm uppercase tracking-widest text-slate-500 mb-6">Company</h4>
          <ul className="flex flex-col gap-4 font-sans text-slate-300">
            <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">System Operational</span>
        </div>
        <p className="font-sans text-sm text-slate-500">
          © {new Date().getFullYear()} Trace. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="relative w-full min-h-screen bg-background text-primary">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;