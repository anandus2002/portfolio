import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Rocket,
  Send,
  Sparkles,
  Zap,
  X,
} from 'lucide-react';

const profile = {
  name: 'Anandu S',
  role: 'Software Developer',
  email: 'anandupunnayam@gmail.com',
  phone: '+91 9947968927',
  location: 'Kochi, Kerala, India',
  github: 'https://github.com/anandus2002',
  linkedin: 'https://www.linkedin.com/in/anandu--s',
  resume: './ANANDU_S_CV.pdf',
  summary:
    'Motivated and detail-oriented software developer with a strong foundation in computer science, hands-on experience across Python, JavaScript, PHP, React, Laravel, Django, and a growing data science toolkit.',
};

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
];

const stats = [
  { value: '2', label: 'Featured projects' },
  { value: '12+', label: 'Core technologies' },
  { value: '2', label: 'Professional roles' },
  { value: '4', label: 'Languages spoken' },
];

const education = [
  {
    period: '2020 - 2024',
    title: 'B.Tech in Computer Science Engineering',
    place: 'Mar Baselios Institute of Technology and Science',
    detail: 'Nellimattam, Ernakulam, Kerala, India - CGPA 6.65',
  },
  {
    period: '2018 - 2020',
    title: 'Higher Secondary Education',
    place: 'Mar Elias Higher Secondary School',
    detail: 'Kottapady, Kerala, India - 85%',
  },
  {
    period: '2017 - 2018',
    title: 'High School Education',
    place: 'Mar Elias Higher Secondary School',
    detail: 'Kottapady, Kerala, India - 94%',
  },
];

const skills = [
  { name: 'Python', level: 90, type: 'Language' },
  { name: 'JavaScript', level: 86, type: 'Language' },
  { name: 'HTML/CSS', level: 90, type: 'Frontend' },
  { name: 'React.js', level: 84, type: 'Frontend' },
  { name: 'PHP', level: 72, type: 'Backend' },
  { name: 'Laravel', level: 70, type: 'Backend' },
  { name: 'Django', level: 78, type: 'Backend' },
  { name: 'MySQL', level: 82, type: 'Database' },
  { name: 'Pandas', level: 82, type: 'Data' },
  { name: 'NumPy', level: 80, type: 'Data' },
  { name: 'Matplotlib', level: 74, type: 'Data' },
  { name: 'Seaborn', level: 74, type: 'Data' },
];

const skillGroups = ['Language', 'Frontend', 'Backend', 'Database', 'Data'];

const heroStack = ['React.js', 'Laravel', 'Django', 'Python', 'MySQL', 'Pandas', 'WebSockets', 'IoT'];

const labCards = [
  { label: 'Current mode', value: 'Build fast', icon: Rocket },
  { label: 'Style', value: 'Clean UI', icon: Layers3 },
  { label: 'Energy', value: 'Always learning', icon: Zap },
];

const projects = [
  {
    title: 'Bicycle Rental Website',
    eyebrow: 'Full-stack rental platform',
    description:
      'A responsive rental experience with bicycle availability, user data, rental history, and optimized MySQL storage behind a Laravel API.',
    impact: 'Built for smooth booking, cleaner inventory handling, and a practical customer flow.',
    stack: ['React.js', 'Laravel', 'MySQL', 'JavaScript', 'CSS'],
    accent: 'rental',
  },
  {
    title: 'Fall Detection and Remote Monitoring',
    eyebrow: 'Healthcare IoT dashboard',
    description:
      'A caregiver dashboard for elderly monitoring with authentication, sensor-backed fall events, and real-time alerts through WebSocket communication.',
    impact: 'Focused on immediate notification, readable monitoring states, and fast response moments.',
    stack: ['React.js', 'Laravel', 'MySQL', 'WebSockets', 'IoT'],
    accent: 'health',
  },
];

const experience = [
  {
    company: 'Future Optima IT Solutions Pvt Limited',
    role: 'Data Science Internship',
    period: 'July 2024 - Jan 2025',
    location: 'Kochi, Kerala',
    points: [
      'Performed data cleaning, preprocessing, and feature engineering with Python, Pandas, NumPy, and SQL.',
      'Used exploratory data analysis to investigate business problems and present insights with Matplotlib and Seaborn.',
      'Supported deployed machine learning models and monitored production performance over time.',
    ],
  },
  {
    company: 'Mdigitz Soft Solutions',
    role: 'Software Developer Trainee',
    period: 'Nov 2024 - July 2025',
    location: 'Kochi, Kerala',
    points: [
      'Contributed to design, coding, and testing for websites using Python, HTML, CSS, JavaScript, PHP, and React.',
      'Gained hands-on experience across Laravel, Django, and React.js while collaborating in a team setting.',
      'Strengthened practical development habits through implementation, debugging, and delivery cycles.',
    ],
  },
];

const languages = ['English', 'Tamil', 'Malayalam', 'German A2'];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.18 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  useReveal();

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const groupedSkills = useMemo(
    () =>
      skillGroups.map((group) => ({
        group,
        items: skills.filter((skill) => skill.type === group),
      })),
    [],
  );

  const handleContact = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <div className="ambient-lines" aria-hidden="true" />
      <Header
        menuOpen={menuOpen}
        activeSection={activeSection}
        onToggle={() => setMenuOpen((open) => !open)}
        onNavigate={closeMenu}
      />
      <main>
        <Hero />
        <About />
        <Skills groupedSkills={groupedSkills} />
        <Projects />
        <Experience />
        <Contact onSubmit={handleContact} />
      </main>
    </div>
  );
}

function Header({ menuOpen, activeSection, onToggle, onNavigate }) {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#home" onClick={onNavigate} aria-label="Go to home">
        <span>AS</span>
      </a>

      <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
        {navItems.map(([label, id]) => (
          <a
            key={id}
            className={activeSection === id ? 'nav-link active' : 'nav-link'}
            href={`#${id}`}
            onClick={onNavigate}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
          <Github size={18} />
        </a>
        <a className="resume-pill" href={profile.resume} download>
          <Download size={17} />
          <span>CV</span>
        </a>
        <button className="menu-button" type="button" onClick={onToggle} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section section">
      <div className="hero-copy" data-reveal>
        <p className="section-kicker">
          <Sparkles size={16} />
          Available for software roles
        </p>
        <h1>
          {profile.name}
          <span>{profile.role}</span>
        </h1>
        <p className="hero-summary">{profile.summary}</p>

        <div className="hero-actions">
          <a className="primary-action" href="#projects">
            View work
            <ArrowUpRight size={18} />
          </a>
          <a className="secondary-action" href={profile.resume} download>
            Download CV
            <Download size={18} />
          </a>
        </div>

        <div className="social-row" aria-label="Social links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="kinetic-stage" aria-label="Animated developer workspace">
          <div className="stage-scanline" aria-hidden="true" />
          <div className="stage-ribbon ribbon-one" aria-hidden="true" />
          <div className="stage-ribbon ribbon-two" aria-hidden="true" />

          <div className="lab-card command-card">
            <div className="lab-eyebrow">
              <Cpu size={17} />
              Anandu.system
            </div>
            <h2>Build. Learn. Ship.</h2>
            <p>Frontend polish, backend flow, data sense, and steady problem solving.</p>
            <div className="command-pills">
              {labCards.map(({ label, value, icon: Icon }) => (
                <span key={label}>
                  <Icon size={15} />
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
              ))}
            </div>
          </div>

          <div className="orbit-board" aria-hidden="true">
            <div className="orbit-ring ring-a" />
            <div className="orbit-ring ring-b" />
            <div className="orbit-center">
              <Braces size={28} />
              <strong>AS</strong>
              <span>dev core</span>
            </div>
            {['React', 'Python', 'SQL', 'Laravel', 'Django'].map((item, index) => (
              <span className={`orbit-chip chip-${index + 1}`} key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="status-card">
            <span>response time</span>
            <strong>Fast</strong>
            <div>
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="marquee-card" aria-hidden="true">
            <div className="marquee-track">
              {[...heroStack, ...heroStack].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="terminal-card" aria-label="Developer profile">
          <div className="terminal-header">
            <span />
            <span />
            <span />
          </div>
          <code>
            <span>const developer = &#123;</span>
            <span> focus: "useful products",</span>
            <span> stack: ["React", "Python", "SQL"],</span>
            <span> mode: "learn fast, build clean"</span>
            <span>&#125;</span>
          </code>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <SectionHeader eyebrow="About" title="A practical developer with product instincts" />
      <div className="about-grid">
        <div className="about-panel intro-panel" data-reveal>
          <p>
            I enjoy turning real problems into clean, responsive interfaces and dependable backend
            flows. My foundation is computer science, but my strongest work happens where design,
            data, and application logic meet.
          </p>
          <p>
            Recently I have worked across data science tasks, web development, React interfaces,
            Laravel APIs, Django projects, SQL workflows, and production-minded debugging.
          </p>
        </div>

        <div className="metric-grid" data-reveal>
          {stats.map((item) => (
            <div className="metric-card" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="education-strip" data-reveal>
        {education.map((item) => (
          <article key={item.title}>
            <span>{item.period}</span>
            <h3>{item.title}</h3>
            <p>{item.place}</p>
            <small>{item.detail}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills({ groupedSkills }) {
  return (
    <section id="skills" className="section skills-section">
      <SectionHeader eyebrow="Skills" title="Tools I use to move from idea to working product" />
      <div className="skills-layout">
        {groupedSkills.map(({ group, items }) => (
          <article className="skill-group" key={group} data-reveal>
            <div className="skill-group-title">
              {group === 'Data' ? <Database size={19} /> : <Code2 size={19} />}
              <h3>{group}</h3>
            </div>
            <div className="skill-list">
              {items.map((skill) => (
                <div className="skill-meter" key={skill.name}>
                  <div>
                    <span>{skill.name}</span>
                    <small>{skill.level}%</small>
                  </div>
                  <div className="meter-track">
                    <span style={{ '--level': `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <SectionHeader eyebrow="Projects" title="Selected work with real-world direction" />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className={`project-card ${project.accent}`} key={project.title} data-reveal>
            <div className="project-index">0{index + 1}</div>
            <p>{project.eyebrow}</p>
            <h3>{project.title}</h3>
            <span>{project.description}</span>
            <strong>{project.impact}</strong>
            <div className="stack-list">
              {project.stack.map((item) => (
                <small key={item}>{item}</small>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <SectionHeader eyebrow="Experience" title="Training ground, delivery habits, and data thinking" />
      <div className="experience-grid">
        {experience.map((item) => (
          <article className="experience-card" key={item.company} data-reveal>
            <div className="experience-topline">
              <BriefcaseBusiness size={20} />
              <span>{item.period}</span>
            </div>
            <h3>{item.role}</h3>
            <p>{item.company}</p>
            <small>
              <MapPin size={14} />
              {item.location}
            </small>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="language-panel" data-reveal>
        <h3>Languages</h3>
        <div>
          {languages.map((language) => (
            <span key={language}>{language}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ onSubmit }) {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-card" data-reveal>
        <div>
          <p className="section-kicker">
            <MessageSquare size={16} />
            Contact
          </p>
          <h2>Let us build something useful.</h2>
          <p>
            I am open to software development roles, trainee opportunities, and projects where a
            careful builder can make a visible difference.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail size={17} />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <Phone size={17} />
              {profile.phone}
            </a>
            <span>
              <MapPin size={17} />
              {profile.location}
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label>
            <span>Name</span>
            <input name="name" type="text" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="4" required />
          </label>
          <button type="submit">
            Send message
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title }) {
  return (
    <div className="section-header" data-reveal>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default App;
