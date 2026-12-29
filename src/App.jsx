import React, { useState } from 'react';
import {
  Mail,
  FileText,
  ExternalLink,
  Cpu,
  Terminal,
  Layers,
  X,
  ArrowUpRight,
  Sparkles,
  Code2,
  Database
} from 'lucide-react';

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

// ==========================================
// 1. EDIT YOUR PERSONAL DETAILS HERE
// ==========================================
const PROFILE = {
  name: "Saksham Inde",
  role: "AI/ML & Software Systems Engineer",
  tagline: "Architecting low-latency computer vision pipelines and secure, real-time authentication systems.",
  location: "India",
  email: "saksham.iits.edu@gmail.com",
  github: "https://github.com/Sakshu-CSE-AIML",
  linkedin: "https://www.linkedin.com/in/saksham-inde-694196233",
  resumeUrl: "/resume.pdf", 
  about:
    "I bridge the gap between core software engineering and applied artificial intelligence. From building real-time computer vision surveillance pipelines with cryptographic audit trails to designing multimodal biometric OS authentication systems, I focus on engineering reliable, low-latency technology.",
};

const PROJECTS = [
  {
    id: 1,
    title: "Tactical AI Border Surveillance Command",
    category: "aiml",
    badge: "Computer Vision + Edge Systems",
    summary:
      "Real-time multi-stage surveillance pipeline featuring CLAHE low-light enhancement, YOLOv8 object tracking, ArcFace watchlist verification, liveness anti-spoofing, geofencing alerts, and tamper-evident cryptographic audit logs.",
    metrics: "Sub-50ms inference latency • SHA-256 hash-chain audit ledger",
    stack: ["Python", "YOLOv8", "ArcFace", "RetinaFace", "OpenCV", "Streamlit"],
    github: "https://github.com/Sakshu-CSE-AIML/Tactical-AI-Border-Surveillance",
    demo: "",
    architecture: [
      "Frame ingestion with adaptive CLAHE night-vision enhancement and pseudo-thermal filtering.",
      "YOLOv8 + ByteTrack multi-object detection and trajectory tracking across virtual red-zone geofences.",
      "Liveness anti-spoofing checks paired with ArcFace embedding matching against a watchlist database.",
      "Immutable SHA-256 hash-chained CSV event ledger with automated TTS voice and siren alerts."
    ]
  },
  {
    id: 2,
    title: "Multimodal AI Biometric Windows Unlock System",
    category: "sde",
    badge: "Biometric Security + OS Systems",
    summary:
      "Desktop security and laptop authentication framework combining facial recognition, liveness verification, and OS-level credential integration to provide fast, spoof-resistant workstation access.",
    metrics: "60/40 periocular-voice fusion • Windows DPAPI & SHA-256 audit chain",
    stack: ["Python", "MediaPipe", "MobileFaceNet (ONNX)", "faster-whisper", "Windows DPAPI", "OpenCV"],
    github: "https://github.com/Sakshu-CSE-AIML/Multimodal-Biometric-Windows-Unlock",
    demo: "",
    architecture: [
      "Encrypted local enrollment of multimodal user biometric embeddings (face + secondary verification).",
      "Real-time camera capture with blink/motion liveness detection to block photo or video replay attacks.",
      "Pre-computed vector similarity matching for rapid sub-second authentication.",
      "Secure OS-level lock/unlock state hooks and local encrypted access logs."
    ]
  }
];

const SKILLS = [
  {
    title: "Languages",
    icon: <Code2 className="w-5 h-5 text-indigo-400" />,
    items: ["C++", "Python", "SQL", "JavaScript / TypeScript", "Bash"]
  },
  {
    title: "AI & Computer Vision",
    icon: <Cpu className="w-5 h-5 text-emerald-400" />,
    items: ["PyTorch", "OpenCV", "YOLOv8", "ArcFace / DeepFace", "Scikit-Learn", "NumPy / Pandas"]
  },
  {
    title: "Software & Systems",
    icon: <Database className="w-5 h-5 text-sky-400" />,
    items: ["React", "FastAPI", "Streamlit", "PostgreSQL", "Docker", "Git", "Linux", "DSA & System Design"]
  }
];

const TIMELINE = [
  {
    period: "2026 – Present",
    title: "M.Tech in Artificial Intelligence & Data Science",
    org: "Indian Institute of Information Technology (IIIT) Kota",
    details: "Focusing on deep learning, computer vision, scalable data systems, and algorithmic optimization."
  },
  {
    period: "Previous",
    title: "B.Tech in Computer Science & Engineering",
    org: "Savitribai Phule Pune University",
    details: "Core coursework in Data Structures, Algorithms, Operating Systems, Database Management, and Computer Networks."
  }
];

// ==========================================
// 2. MAIN APPLICATION COMPONENT
// ==========================================
export default function App() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = PROJECTS.filter((p) =>
    filter === "all" ? true : p.category === filter
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200 font-sans">
      {/* Subtle Ambient Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/75 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-mono font-bold text-slate-100 tracking-tight flex items-center gap-2">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span>{PROFILE.name.toLowerCase().replace(/\s+/g, ".")}</span>
          </a>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-white transition">Stack</a>
            <a href="#education" className="hover:text-white transition">Education</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Open to SDE &amp; AI/ML Engineering Roles</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4">
          {PROFILE.name}
        </h1>
        <h2 className="text-xl sm:text-2xl font-medium text-indigo-400 mb-6">
          {PROFILE.role}
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed mb-8">
          {PROFILE.tagline}
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition flex items-center gap-2"
          >
            Explore Work <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-indigo-400" /> Resume
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3">01. About</h3>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
          {PROFILE.about}
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">02. Selected Work</h3>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Engineering &amp; AI Projects</h2>
          </div>

          {/* Interactive Domain Filter */}
          <div className="inline-flex p-1 rounded-lg bg-slate-900 border border-slate-800">
            {[
              { key: "all", label: "All Projects (2)" },
              { key: "aiml", label: "Computer Vision" },
              { key: "sde", label: "Security & Systems" }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition ${
                  filter === tab.key
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 p-6 flex flex-col justify-between transition duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-indigo-300 border border-slate-700/60">
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-white transition"
                        title="Source Code"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-white transition"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition mb-2">
                  {project.title}
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {project.summary}
                </p>
                <p className="text-xs font-mono text-emerald-400/90 mb-5">
                  {project.metrics}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition"
                >
                  <Layers className="w-3.5 h-3.5 text-indigo-400" /> View System Architecture
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">03. Technical Stack</h3>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">Core Competencies</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {SKILLS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6"
            >
              <div className="flex items-center gap-2.5 mb-4">
                {group.icon}
                <h4 className="font-semibold text-white">{group.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 border border-slate-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Experience Section */}
      <section id="education" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">04. Background</h3>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">Education &amp; Experience</h2>
        <div className="space-y-6">
          {TIMELINE.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/40 border border-slate-800/80 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div>
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
                <p className="text-sm font-medium text-indigo-400 mt-0.5">{item.org}</p>
                <p className="text-sm text-slate-400 mt-2 max-w-2xl">{item.details}</p>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800 shrink-0">
                {item.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-slate-300 transition">Email</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-slate-300 transition">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-300 transition">LinkedIn</a>
        </div>
      </footer>

      {/* Architecture Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-mono text-indigo-400">{selectedProject.badge}</span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              {selectedProject.summary}
            </p>

            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              System Architecture &amp; Pipeline Flow
            </h4>
            <ul className="space-y-2.5 mb-6">
              {selectedProject.architecture.map((step, index) => (
                <li key={index} className="text-sm text-slate-300 flex items-start gap-2.5">
                  <span className="font-mono text-xs text-indigo-400 mt-0.5">0{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-end gap-3">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5"
              >
                <GithubIcon className="w-3.5 h-3.5" /> View Repository
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
