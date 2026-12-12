"use client";

import { Mail, ExternalLink, ArrowUpRight, Download } from "lucide-react";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

type Project = {
  name: string;
  period: string;
  description: string;
  stack: string[];
  github: string | null;
  live: string | null;
  status: string;
};

const PROJECTS: Project[] = [
  {
    name: "Kutio",
    period: "Jun 2026 – Present",
    description:
      "A client writes to the barbershop on WhatsApp and a bot books the appointment, while the owner follows the chats live. It's my own product and I'm building it to sell.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    github: null,
    live: null,
    status: "In development",
  },
  {
    name: "Office messaging app",
    period: "Jul 2026 – Present",
    description:
      "An office chat I built from scratch. People send files and voice notes, run polls, jump on a video call or take over a coworker's screen when something breaks. There's no central server, the computers talk to each other over the local network, and there's an Android app too. It isn't on sale yet. That's the plan, though.",
    stack: ["Electron", "Node.js", "Android"],
    github: null,
    live: null,
    status: "In development",
  },
  {
    name: "InvertIA",
    period: "May – Jun 2026",
    description:
      "Three AI agents look at the same stock and don't always agree. One watches risk, another cares about return, and the third reads what the wider market is doing. They argue it out and hand you one recommendation, with the disagreements in plain sight. Data comes from Yahoo Finance, Finnhub and FRED. FinBERT reads the news.",
    stack: ["Next.js", "Python", "FastAPI", "Claude API", "FinBERT"],
    github: "https://github.com/JDiego978/invertia",
    live: null,
    status: "Side project",
  },
  {
    name: "LabControl",
    period: "2024 – 2026",
    description:
      "It started as school research a classmate and I presented at RedColsi 2024, about what a lab inventory system actually needs. Now it's a web app. It tracks inventory and expiry dates, handles requests from teachers and students and exports reports. Each school only sees its own data.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    github: "https://github.com/JDiego978/LabControl",
    live: "https://labcontrol-two.vercel.app",
    status: "Live",
  },
  {
    name: "Conectados",
    period: "Apr 2026",
    description:
      "A desktop app I built for a company in the hardware sector. Someone types an order in, it looks up the client and the products, and the order lands straight in Total, the ERP they already use.",
    stack: ["Java", "JavaFX"],
    github: null,
    live: null,
    status: "Client work",
  },
  {
    name: "Auto parts store",
    period: "Jul 2026",
    description: "An online store on Odoo for a client that sells car parts. Freelance.",
    stack: ["Odoo"],
    github: null,
    live: null,
    status: "Client work",
  },
];

const STACK = {
  "Languages": ["Java", "Python", "TypeScript", "JavaScript", "Scala"],
  "Frontend & Backend": ["Next.js", "React", "Tailwind CSS", "Spring Boot", "FastAPI", "Supabase", "PostgreSQL", "Electron"],
  "Automation & Tools": ["n8n", "Odoo", "Claude API", "Docker", "Linux", "Git", "Vercel"],
};

const EXPERIENCE = [
  {
    role: "Software Developer & IT Support",
    company: "Ferrotornillos La Bandera",
    period: "Dec 2025 – Present",
    bullets: [
      "It began as a Java desktop app. Today it's a web dashboard with 22 modules that about 20 people use every day, and somewhere between 100 and 200 sales invoices go through it daily.",
      "It covers orders, deliveries, the warehouse, quotes, invoices, collections, attendance and bank reconciliation. It's connected to the ERP and Odoo, and n8n moves the orders along.",
      "I also made the office chat we use, the AI agents people talk to from Odoo, WhatsApp, Instagram or Facebook, and the company's Odoo website.",
    ],
  },
  {
    role: "Technology Manager",
    company: "Nova — Universidad Icesi",
    period: "Jan 2026 – Jun 2026",
    bullets: [
      "Led the technology area of the student organization and coordinated the team",
      "Planned, designed, and deployed the organization's official website",
    ],
  },
  {
    role: "Research Intern",
    company: "Colegio Americano de Cali",
    period: "2024",
    bullets: [
      "A classmate and I asked what an inventory system for a school chemistry lab would actually need, using our own school's lab as the case study.",
      "We presented it at RedColsi 2024, a national academic conference. I later turned it into LabControl.",
    ],
  },
];

export default function Home() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      {/* Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(10,10,10,0.8)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "0 24px",
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontWeight: 600, color: "var(--text)" }}>Juan Diego</span>
          <div style={{ display: "flex", gap: 24 }}>
            {["Projects", "Stack", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  color: "var(--muted)",
                  textDecoration: "none",
                  fontSize: 14,
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "var(--text)")}
                onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "var(--muted)")}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxWidth: 900,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <p style={{ color: "var(--accent)", fontSize: 14, marginBottom: 16, fontWeight: 500 }}>
          Systems Engineering Student · Universidad Icesi · Cali, Colombia
        </p>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
            color: "var(--text)",
          }}
        >
          I build custom software,
          <br />
          <span style={{ color: "var(--accent)" }}>automations and AI agents.</span>
        </h1>
        <p
          style={{
            color: "var(--muted)",
            fontSize: 18,
            maxWidth: 520,
            lineHeight: 1.6,
            marginBottom: 40,
          }}
        >
          Some businesses don&apos;t fit the software you can buy off the shelf. I build theirs.
          Most of my work so far has been at Ferrotornillos La Bandera, a hardware distributor,
          where about 20 people run their day on a dashboard I made.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href="#projects"
            style={{
              backgroundColor: "var(--accent)",
              color: "#fff",
              padding: "12px 24px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 500,
              fontSize: 15,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            See my work <ArrowUpRight size={16} />
          </a>
          <a
            href="#contact"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text)",
              padding: "12px 24px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 500,
              fontSize: 15,
            }}
          >
            Get in touch
          </a>
          <a
            href="/Juan-Diego-Valverde-CV.pdf"
            download
            style={{
              border: "1px solid var(--border)",
              color: "var(--muted)",
              padding: "12px 24px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 500,
              fontSize: 15,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Download size={15} /> CV
          </a>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>Projects</h2>
        <p style={{ color: "var(--muted)", marginBottom: 40, fontSize: 15 }}>
          Things I&apos;ve built for work, for clients and for myself.
        </p>
        <div style={{ display: "grid", gap: 16 }}>
          {PROJECTS.map((p) => (
            <div
              key={p.name}
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: 28,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: 10,
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--text)", margin: 0 }}>{p.name}</h3>
                  <span
                    style={{
                      fontSize: 12,
                      padding: "2px 10px",
                      borderRadius: 20,
                      backgroundColor: p.status === "Live" ? "rgba(34,197,94,0.1)" : "rgba(37,99,235,0.1)",
                      color: p.status === "Live" ? "#22c55e" : "var(--accent)",
                      fontWeight: 500,
                    }}
                  >
                    {p.status}
                  </span>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{p.period}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--muted)", display: "flex", alignItems: "center" }}
                      title="GitHub"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--muted)", display: "flex", alignItems: "center" }}
                      title="Live"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
                {p.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: 12,
                      padding: "3px 10px",
                      borderRadius: 6,
                      backgroundColor: "var(--bg)",
                      border: "1px solid var(--border)",
                      color: "var(--muted)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section id="stack" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>Stack</h2>
        <p style={{ color: "var(--muted)", marginBottom: 40, fontSize: 15 }}>
          Tools I use to build and ship.
        </p>
        <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {Object.entries(STACK).map(([category, items]) => (
            <div
              key={category}
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: 24,
              }}
            >
              <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {category}
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: 13,
                      padding: "4px 12px",
                      borderRadius: 6,
                      backgroundColor: "var(--bg)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, color: "var(--text)" }}>Experience</h2>
        <p style={{ color: "var(--muted)", marginBottom: 40, fontSize: 15 }}>
          Where I have worked and what I built.
        </p>
        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 6,
              bottom: 6,
              width: 2,
              backgroundColor: "var(--border)",
              borderRadius: 2,
            }}
          />
          {EXPERIENCE.map((exp, i) => (
            <div key={i} style={{ position: "relative", marginBottom: 40 }}>
              <div
                style={{
                  position: "absolute",
                  left: -33,
                  top: 6,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: "var(--accent)",
                  border: "2px solid var(--bg)",
                }}
              />
              <div
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 24,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--text)", margin: 0 }}>{exp.role}</h3>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{exp.period}</span>
                </div>
                <p style={{ color: "var(--accent)", fontSize: 14, marginBottom: 12, fontWeight: 500 }}>{exp.company}</p>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
        <div
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: "48px 40px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12, color: "var(--text)" }}>
            Let&apos;s work together
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 16, marginBottom: 36, maxWidth: 400, margin: "0 auto 36px" }}>
            Open to part-time remote work and freelance projects. If something at your company still
            gets done by hand, write to me.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="mailto:valverdejuandiego565@gmail.com"
              style={{
                backgroundColor: "var(--accent)",
                color: "#fff",
                padding: "12px 24px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 15,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Mail size={16} /> Email me
            </a>
            <a
              href="https://linkedin.com/in/juandiego-valverde"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                border: "1px solid var(--border)",
                color: "var(--text)",
                padding: "12px 24px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 15,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a
              href="https://github.com/JDiego978"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                border: "1px solid var(--border)",
                color: "var(--text)",
                padding: "12px 24px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 500,
                fontSize: 15,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <GithubIcon size={16} /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "24px",
          textAlign: "center",
          color: "var(--muted)",
          fontSize: 13,
        }}
      >
        Juan Diego Valverde · Built with Next.js · Cali, Colombia
      </footer>
    </div>
  );
}
