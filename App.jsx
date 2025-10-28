import React from "react";
import { motion } from "framer-motion";

function Icon({ children, size=18 }){
  return <span style={{display:'inline-flex', width:size, height:size}} aria-hidden>{children}</span>
}

function IconGitHub({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 .5C5.73.5.75 5.48.75 11.76c0 4.94 3.2 9.13 7.64 10.61.56.1.77-.24.77-.54 0-.26-.01-1.12-.01-2.03-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .17 1.57-.76 1.57-.76.99-1.7 2.6-1.21 3.24-.93.1-.73.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.4.11-2.92 0 0 .95-.3 3.12 1.14.9-.25 1.86-.38 2.82-.38.96 0 1.92.13 2.82.38 2.16-1.44 3.11-1.14 3.11-1.14.61 1.52.23 2.64.11 2.92.72.78 1.15 1.77 1.15 2.99 0 4.3-2.62 5.25-5.11 5.52.4.34.76 1.02.76 2.06 0 1.49-.01 2.69-.01 3.06 0 .29.2.65.78.54C19.05 20.89 22.25 16.7 22.25 11.76 22.25 5.48 17.27.5 11 .5z" fill="currentColor" />
    </svg>
  );
}

function IconExternalLink({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M14 3h7v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 14L21 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 21H3V3h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCode({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M16 18l6-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 6L2 12l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconUsers({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M17 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconDatabase({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 5v6c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 11v6c0 1.66 4.03 3 9 3s9-1.34 9-3v-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconCloud({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M20 17.58A5 5 0 0018 7h-1.26A8 8 0 104 16.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Main component
export default function HireWisePortfolio() {
  return (
    <div className="min-h-screen text-gray-100 antialiased">
      <header className="sticky top-0 z-20 backdrop-blur bg-black/60 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-400 flex items-center justify-center shadow">
              <span className="font-extrabold text-lg text-black">H</span>
            </div>
            <div>
              <div className="text-sm font-semibold">HireWise AI</div>
              <div className="text-xs text-gray-400">Recruitment Reinvented</div>
            </div>
          </div>

          <nav className="flex items-center gap-4 text-sm text-gray-300">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#team" className="hover:text-white">Team</a>
            <a href="#assets" className="hover:text-white">Assets</a>
            <a href="#contact" className="hover:text-white inline-flex items-center gap-2">
              <IconGitHub size={14} /> GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        <section id="home" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-10">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-700 to-violet-500/80 px-3 py-1 rounded-full text-sm font-medium">
              <span className="text-white/95">Launch Project</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
              HireWise AI — <span className="text-transparent bg-clip-text" style={{background: 'linear-gradient(90deg, #a78bfa, #7c3aed)'}}>Recruitment Reinvented</span>
            </h1>

            <p className="text-gray-300 max-w-xl">
              A storytelling-driven recruitment platform that blends human hiring wisdom with AI precision. From job description optimization to transcript analysis and candidate rankings — HireWise helps teams hire faster and fairer.
            </p>

            <div className="flex gap-3">
              <a href="#getstarted" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 px-4 py-2 rounded-lg text-sm font-semibold shadow">Get Prototype</a>
              <a href="#about" className="inline-flex items-center gap-2 border border-gray-800 px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white">Read Case Study</a>
            </div>

            <div className="text-gray-400 text-sm mt-3"><strong>Team:</strong> Dev1, Dev2, Dev3</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="w-full">
            <div className="rounded-2xl border border-gray-800 p-6 bg-gradient-to-br from-[#08010e] to-[#0b0216] shadow-2xl">
              <div className="h-64 rounded-xl overflow-hidden bg-gradient-to-br from-[#13021a] to-[#1a0424] p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="h-3 w-28 bg-gradient-to-r from-purple-500 to-violet-400 rounded-full" />
                    <div className="mt-2 text-sm text-gray-400">Candidate ranking snapshot</div>
                  </div>
                  <div className="text-xs text-gray-500">v1.0 • Prototype</div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg bg-black/40">
                    <div className="text-xs text-gray-400">Top Candidate</div>
                    <div className="mt-2 font-semibold">S. Mwangi</div>
                    <div className="text-xs text-gray-500 mt-1">Score: 92/100</div>
                  </div>
                  <div className="p-3 rounded-lg bg-black/40">
                    <div className="text-xs text-gray-400">Avg Time to Hire</div>
                    <div className="mt-2 font-semibold">14 days</div>
                    <div className="text-xs text-gray-500 mt-1">Goal: 10 days</div>
                  </div>
                  <div className="p-3 rounded-lg bg-black/40">
                    <div className="text-xs text-gray-400">Bias Index</div>
                    <div className="mt-2 font-semibold">0.03</div>
                    <div className="text-xs text-gray-500 mt-1">Lower is better</div>
                  </div>
                </div>

                <div className="mt-4 border-t border-gray-800 pt-3 text-xs text-gray-400">Replace this mockup with screenshots or live embed of the dashboard.</div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="mt-14">
          <h2 className="text-2xl font-bold">Story — Why HireWise exists</h2>
          <p className="mt-4 text-gray-300 max-w-3xl">Hiring is messy: long cycles, unconscious bias, and inconsistent job descriptions often lead to friction for both recruiters and candidates. HireWise started as a simple idea — what if we could make hiring conversational, clear, and fair?</p>
          <p className="mt-3 text-gray-300 max-w-3xl">Over three sprints we prototyped an AI-first workflow: rewrite job descriptions for clarity, parse incoming CVs with semantic matching, generate screening questions tailored to role and culture, then analyze interview transcripts to score responses. Each iteration taught us where AI helps most — and where humans should stay in control.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard icon={<IconCode />} title="AI Job Optimizer" desc="GPT-powered rewrites to make JDs inclusive and clear." />
            <FeatureCard icon={<IconUsers />} title="CV Analyzer" desc="Semantic ranking against job spec; explainable scoring." />
            <FeatureCard icon={<IconDatabase />} title="Transcript Analyzer" desc="Upload transcripts and generate interview insights." />
          </div>
        </section>

        <section id="team" className="mt-14">
          <h2 className="text-2xl font-bold">Team</h2>
          <p className="mt-2 text-gray-300 max-w-xl">Small cross-functional team working in tight sprints.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <TeamCard name="Dev1" role="Lead Full-Stack Developer" duties={["Architecture", "React frontend", "Cloud deployment"]} />
            <TeamCard name="Dev2" role="Backend & AI Integration" duties={["Node.js/Express", "Postgres/MongoDB", "OpenAI integration"]} />
            <TeamCard name="Dev3" role="UI/UX & QA" duties={["Wireframes", "Testing", "Documentation"]} />
          </div>
        </section>

        <section id="assets" className="mt-14">
          <h2 className="text-2xl font-bold">Assets</h2>
          <p className="mt-2 text-gray-300">Links and resources to include with your portfolio.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <AssetCard title="GitHub Repo" desc="Repository with branches and commit history for Dev1/2/3." icon={<IconGitHub />} link="#" />
            <AssetCard title="Figma Wireframes" desc="Design system, components, and pages (Figma link placeholder)." icon={<IconExternalLink />} link="#" />
            <AssetCard title="Demo Video" desc="Walkthrough video with captions; link or embedded player." icon={<IconExternalLink />} link="#" />
          </div>
        </section>

        <section id="contact" className="mt-14 mb-24">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2 text-gray-300">Want the repo, demo, or to collaborate? Reach out — contact links are placeholders.</p>
          <div className="mt-4 flex gap-3">
            <a className="px-4 py-2 rounded-md bg-violet-600 font-semibold" href="#">Email Team</a>
            <a className="px-4 py-2 rounded-md border border-gray-800 text-gray-200" href="#">Request Demo</a>
          </div>
        </section>

        <footer className="mt-16 pb-12 text-center text-sm text-gray-500">© {new Date().getFullYear()} HireWise AI — Prototype.</footer>
      </main>
    </div>
  );
}

/* Subcomponents */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-4 rounded-lg border border-gray-800 bg-gradient-to-br from-[#07010d] to-[#0b0216]">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-md bg-black/20">{icon}</div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-gray-400">{desc}</div>
        </div>
      </div>
    </div>
  );
}

function TeamCard({ name, role, duties }) {
  return (
    <div className="p-4 rounded-lg border border-gray-800 bg-black/20">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-violet-400 flex items-center justify-center font-bold text-black">{name[0]}</div>
        <div>
          <div className="font-semibold">{name}</div>
          <div className="text-xs text-gray-400">{role}</div>
        </div>
      </div>
      <ul className="mt-3 text-sm text-gray-300 space-y-1">
        {duties.map((d) => (
          <li key={d}>• {d}</li>
        ))}
      </ul>
    </div>
  );
}

function AssetCard({ title, desc, icon, link }) {
  return (
    <div className="p-4 rounded-lg border border-gray-800 bg-gradient-to-br from-[#07010d] to-[#0b0216] flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-black/20">{icon}</div>
          <div className="font-semibold">{title}</div>
        </div>
        <div className="text-sm text-gray-400 mt-2">{desc}</div>
      </div>
      <a href={link} className="mt-4 inline-flex items-center gap-2 text-sm text-gray-300">Open
        <span style={{display:'inline-flex', width:12, height:12, marginLeft:8}} aria-hidden>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M14 3h7v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 14L21 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 21H3V3h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      </a>
    </div>
  );
}
