const services = [
  {
    title: 'UI/UX Website Design',
    description: 'Clean, user-focused layouts with strong structure, smooth navigation, and polished visual hierarchy.',
  },
  {
    title: 'Frontend Development',
    description: 'Responsive interfaces built with HTML, CSS, and JavaScript for a consistent and reliable experience.',
  },
  {
    title: 'Performance & Responsiveness',
    description: 'Fast, mobile-first websites optimized for speed, accessibility, and dependable performance.',
  },
  {
    title: 'AI & Product Thinking',
    description: 'Product-focused AI experiences that combine technical depth with user-centered strategy.',
  },
];

const stats = [
  { value: '02+', label: 'Years of Experience' },
  { value: '15+', label: 'Projects Completed' },
  { value: '05+', label: 'Clients Served' },
];

const skillGroups = [
  {
    title: 'Core Skills',
    items: ['AI Research', 'Prompt Engineering', 'Algorithm Design', 'Problem Solving'],
  },
  {
    title: 'Frontend Tech',
    items: ['React', 'Tailwind', 'TypeScript', 'Vite'],
  },
  {
    title: 'Design Tools',
    items: ['Figma', 'Adobe XD', 'Illustrator'],
  },
  {
    title: 'Tools & Interaction',
    items: ['GitHub', 'Netlify', 'API Design', 'UX Motion'],
  },
];

import { useEffect } from 'react';

import profileImage from './assets/profile.jpeg';

const socials = [
  { name: 'GitHub', href: 'https://github.com/anupamb-123' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/anupamb' },
  { name: 'Twitter', href: 'https://twitter.com/anupamb' },
];

export default function App() {
  useEffect(() => {
    const animatedElements = Array.from(document.querySelectorAll<HTMLElement>('[data-animate]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute('data-animate-delay')) || 0;
          window.setTimeout(() => entry.target.classList.add('is-visible'), delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    animatedElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#030305] bg-shift text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(124,92,255,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(0,200,255,0.12),_transparent_20%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-10">
        <nav data-animate data-animate-delay="100" className="tilt-header mb-8 flex flex-col gap-4 rounded-full border border-white/10 bg-slate-950/30 px-6 py-4 backdrop-blur-xl shadow-soft md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src={profileImage} alt="Anupam profile" className="h-11 w-11 rounded-full object-cover shadow-inner shadow-white/5" />
            <span className="text-xs uppercase tracking-[0.35em] text-slate-400">Anupam</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300 md:gap-8">
            <a href="#home" className="transition hover:text-white">Home</a>
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#skills" className="transition hover:text-white">Skills</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
          >
            Let&apos;s Talk
          </a>
        </nav>

        <section id="home" data-animate className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.55em] text-slate-400">I am</p>
              <h1 className="max-w-2xl text-6xl font-semibold leading-[0.95] text-white sm:text-7xl">
                Anupam
                <span className="block text-[#7c5cff]">Aspiring AI Engineer</span>
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                Blending thoughtful AI and software engineering with clean, responsive design to build products that look great and perform flawlessly.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-[#7c5cff] px-8 py-4 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                Explore work
              </a>
              <a href="https://github.com/anupamb-123" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/20">
                View GitHub
              </a>
            </div>

            <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.4em] text-slate-400">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Front-end Development</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">AI & Prompt Design</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Responsive Apps</span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-8 shadow-soft backdrop-blur-xl float-card">
            <div className="absolute -right-20 top-12 h-64 w-64 rounded-full bg-[#7c5cff]/20 blur-3xl" />
            <div className="absolute left-10 bottom-10 h-52 w-52 rounded-full bg-[#00c8ff]/15 blur-3xl" />
            <div className="relative flex min-h-[540px] flex-col items-center justify-center gap-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-center">
              <div className="relative h-64 w-64 overflow-hidden rounded-full border border-white/10 bg-white/5">
                <img src={profileImage} alt="Anupam profile" className="h-full w-full object-cover" />
              </div>
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Portfolio</p>
                <h2 className="text-3xl font-semibold text-white">Digital creativity & AI design</h2>
              </div>
            </div>
          </div>
        </section>

        <section id="services" data-animate data-animate-delay="150" className="section-split space-y-10 pt-16">
          <div className="space-y-3 text-center">
            <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Services</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Designing clean, scalable, responsive websites</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article key={service.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft float-card transition hover:-translate-y-1 hover:bg-white/10">
                <p className="text-base uppercase tracking-[0.35em] text-[#7c5cff]">{service.title}</p>
                <p className="mt-5 text-sm leading-8 text-slate-300">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" data-animate data-animate-delay="200" className="section-split grid gap-10 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.45em] text-slate-400">About Me</p>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">I’m a Computer Science student building elegant AI-driven products.</h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              I focus on blending technical expertise, creativity, and user-centered thinking. My experience spans AI fundamentals, frontend engineering, product planning, and digital storytelling.
            </p>
            <div className="grid gap-5 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-7 text-center float-card">
                  <p className="text-5xl font-semibold text-white">{item.value}</p>
                  <p className="mt-3 text-sm text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">My Approach</p>
              <div className="mt-6 grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 float-card">
                  <p className="text-sm font-semibold text-white">Understand users & goals</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 float-card">
                  <p className="text-sm font-semibold text-white">Create clean UI layouts</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 float-card">
                  <p className="text-sm font-semibold text-white">Responsive experiences</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">My Focus</p>
              <p className="mt-5 text-base text-slate-300 leading-8">
                Building refined products that combine AI capability with modern user experiences, using clean code and thoughtful interaction design.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" data-animate data-animate-delay="250" className="section-split space-y-8 pt-16 pb-16">
          <div className="space-y-4 text-center">
            <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Skills</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Crafting seamless UI/UX and clean code</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group) => (
              <article key={group.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-soft float-card">
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-xs text-slate-300">{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" data-animate data-animate-delay="300" className="section-split rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-xl float-card">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Contact</p>
              <h2 className="mt-3 text-4xl font-semibold text-white">Ready to build something together?</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=anupamb.8a@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#7c5cff] px-7 py-4 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                Email me
              </a>
              <a
                href="https://github.com/anupamb-123"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/20"
              >
                GitHub profile
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
