import React, { useState } from "react";
import "./App.css";

const PROJECTS = [
  {
    title: "Phaneros Capital Mobile App",
    category: "Mobile & FinTech",
    stack: ["React Native", "JavaScript", "Android"],
    description:
      "Cross-platform mobile application enabling policyholders and administrators to manage policies, submit and track insurance claims, and access policy documents.",
    repoUrl: "https://github.com/MogauMatsetse/Phaneros_Capital_Mobile_App",
  },
  {
    title: "Zoe Incident Report System",
    category: "Full-Stack Web",
    stack: ["React", "JavaScript", "REST API"],
    description:
      "Enterprise incident reporting and tracking web application featuring role-based user sessions, structured incident compilation, and real-time status tracking.",
    repoUrl: "https://github.com/MogauMatsetse/zoe-incident-report",
  },
  {
    title: "Limpopo Dept. of Housing RMS",
    category: "Enterprise Systems",
    stack: ["JavaScript", "Web Stack", "Workflow Digitization"],
    description:
      "Public-sector Record Management System built to streamline document tracking, retrieval, and municipal administrative workflows.",
    repoUrl: "https://github.com/MogauMatsetse/Lim_Dept_Housing_RMS",
  },
  {
    title: "OneForceZoe Academy",
    category: "EdTech Dashboard",
    stack: ["React", "JavaScript", "UI/UX"],
    description:
      "Responsive learner dashboard designed for tracking enrolled courses, module progress, earned badges, certificates, and student incentives.",
    repoUrl: "https://github.com/MogauMatsetse/OneForceZoe-Academy",
  },
];

const EXPERIENCE = [
  {
    role: "IT Intern / Junior IT Support Technician",
    organization: "Letaba TVET College",
    period: "Aug 2024 – Aug 2026",
    type: "IT Support & Infrastructure",
    highlights: [
      "Delivered Tier 1 and Tier 2 technical support across Windows, macOS, and Linux environments for staff and students, minimizing downtime.",
      "Administered Microsoft 365 (Outlook, Teams, OneDrive) and Active Directory user access provisioning, email configuration, and cloud sync.",
      "Performed systematic Layer 2/3 network diagnostics using Wireshark, SNMP, Ping, and Traceroute to isolate DNS, DHCP, and IP faults across LAN, WAN, and Wi-Fi.",
      "Configured and maintained switches, routers, wireless access points, 802.1Q VLANs, and firewall ACLs in compliance with ICT security and POPIA standards.",
      "Maintained hardware/software asset registers, updated network topology diagrams, executed scheduled backups, and logged incident resolutions.",
    ],
  },
  {
    role: "Full-Stack Developer",
    organization: "Zoe Projects & Consulting",
    period: "Project & Consulting Experience",
    type: "Software Engineering",
    highlights: [
      "Designed and built responsive web and mobile applications using React, React Native, Node.js, Python, and PHP.",
      "Developed public-sector record management and incident reporting workflows to digitize manual operations.",
      "Deployed and maintained scalable cloud-backed services on Microsoft Azure (App Services, Azure Storage).",
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Full-Stack & Mobile Development",
    items: [
      "React & React Native",
      "JavaScript (ES6+)",
      "Node.js & REST APIs",
      "Python & PHP",
      "HTML5 & CSS3",
      "Git & GitHub",
    ],
  },
  {
    title: "Cloud & Productivity Platforms",
    items: [
      "Microsoft Azure (App Services, Storage)",
      "Microsoft 365 (Outlook, Teams, OneDrive)",
      "Active Directory Provisioning",
      "Server Health & Scheduled Backups",
      "Disaster Recovery",
    ],
  },
  {
    title: "IT Support & Operating Systems",
    items: [
      "Tier 1 & Tier 2 Technical Support",
      "Windows, macOS & Linux Administration",
      "Hardware & Software Diagnostics",
      "Service Desk Ticketing & Documentation",
      "IT Asset Register Management",
    ],
  },
  {
    title: "Networking & Security Compliance",
    items: [
      "TCP/IP, DNS, DHCP & 802.1Q VLANs",
      "Router, Switch & AP Provisioning",
      "Wireshark, SNMP, Ping & Traceroute",
      "Firewall Monitoring & ACLs",
      "POPIA Data Protection Compliance",
    ],
  },
];

const CERTIFICATIONS = [
  "Microsoft Certified: Azure Developer Associate",
  "Microsoft Certified: Azure Fundamentals",
  "Cisco Networking Academy: Routing and Switching Essentials",
  "Cisco Networking Academy: Introduction to Cybersecurity",
  "Cisco Networking Academy: Introduction to Networking",
  "Cisco Networking Academy: IT Essentials",
];

export default function App() {
  const [filter, setFilter] = useState("All");

  const filteredExperience =
    filter === "All"
      ? EXPERIENCE
      : EXPERIENCE.filter((item) => item.type === filter);

  return (
    <div className="portfolio">
      {/* Navigation */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            Mogau<span>.dev</span>
          </a>
          <nav className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#education">Credentials</a>
            <a href="#contact" className="nav-cta">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="hero">
        <div className="container hero-content">
          <span className="badge">Open to Work • Johannesburg, South Africa</span>
          <h1>Mogau Sebong Matsetse</h1>
          <h2>
            Full-Stack &amp; Cloud Developer &bull; IT Support &amp; Network
            Infrastructure Specialist
          </h2>
          <p className="hero-summary">
            Hybrid technologist combining 2+ years of hands-on full-stack web &amp;
            mobile engineering (React, React Native, Node.js, Python, PHP, Azure)
            with certified Tier 1/2 IT support, Microsoft 365 administration, and
            enterprise network diagnostics.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Software Projects
            </a>
            <a href="#experience" className="btn btn-secondary">
              Explore IT &amp; Dev Experience
            </a>
            <a
              href="https://github.com/MogauMatsetse"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <h3>Featured Software Projects</h3>
            <p>
              Production web and mobile applications built for enterprise
              operations, insurance workflows, and public-sector digitization.
            </p>
          </div>
          <div className="grid-2">
            {PROJECTS.map((project) => (
              <article key={project.title} className="card project-card">
                <div className="card-top">
                  <span className="tag">{project.category}</span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="repo-link"
                  >
                    Source Code &rarr;
                  </a>
                </div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="pill-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Combined Experience */}
      <section id="experience" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h3>Professional Experience</h3>
            <p>
              End-to-end delivery across software development and enterprise IT
              infrastructure support.
            </p>
            <div className="filter-bar">
              {["All", "IT Support & Infrastructure", "Software Engineering"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`filter-btn ${filter === tab ? "active" : ""}`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="timeline">
            {filteredExperience.map((exp) => (
              <article key={exp.role} className="card exp-card">
                <div className="exp-header">
                  <div>
                    <h4>{exp.role}</h4>
                    <span className="org">{exp.organization}</span>
                  </div>
                  <span className="period">{exp.period}</span>
                </div>
                <ul className="exp-list">
                  {exp.highlights.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <h3>Technical Skills Matrix</h3>
            <p>
              Bridging application code with the underlying cloud, OS, and
              network infrastructure it runs on.
            </p>
          </div>
          <div className="grid-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="card">
                <h4>{group.title}</h4>
                <div className="pill-row">
                  {group.items.map((skill) => (
                    <span key={skill} className="pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h3>Education &amp; Industry Certifications</h3>
          </div>
          <div className="grid-2">
            <div className="card">
              <h4>Academic Qualification</h4>
              <p className="edu-title">
                National Diploma in Information Technology (NQF Level 6)
              </p>
              <p className="edu-meta">
                Vaal University of Technology &bull; Graduated 2022
              </p>
              <hr className="divider" />
              <p className="edu-title">National Senior Certificate (Grade 12)</p>
              <p className="edu-meta">Mohwaduba Secondary School &bull; 2015</p>
            </div>

            <div className="card">
              <h4>Microsoft &amp; Cisco Certifications</h4>
              <ul className="cert-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="footer">
        <div className="container footer-inner">
          <div>
            <h3>Let&apos;s Work Together</h3>
            <p>
              Available for Full-Stack Developer, Cloud Support, and Tier 1/2 IT
              Infrastructure roles in Johannesburg or remote.
            </p>
          </div>
          <div className="contact-links">
            <a href="mailto:mogaumatsetse@gmail.com" className="btn btn-primary">
              mogaumatsetse@gmail.com
            </a>
            <a href="tel:+27796286084" className="btn btn-outline">
              +27 79 628 6084
            </a>
            <a
              href="https://www.linkedin.com/in/mogau-matsetse-a32b8b205"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/MogauMatsetse"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              GitHub
            </a>
          </div>
          <p className="copyright">
            &copy; {new Date().getFullYear()} Mogau Sebong Matsetse &bull;
            Marshalltown, Johannesburg, South Africa
          </p>
        </div>
      </footer>
    </div>
  );
}