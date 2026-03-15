const { useEffect, useMemo, useState } = React;
const motionLib =
  (window.framerMotion && window.framerMotion.motion) ||
  (window["framer-motion"] && window["framer-motion"].motion);
const motion =
  motionLib ||
  new Proxy(
    {},
    {
      get: (_, tag) => tag,
    }
  );

if (!motionLib) {
  console.warn(
    "Framer Motion failed to load. Animations are disabled until the CDN is reachable."
  );
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  {
    title: "Web Development",
    icon: "🌐",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Programming Languages",
    icon: "💻",
    items: ["Python", "SQL", "C/C++"],
  },
  {
    title: "Data Analysis & Visualization",
    icon: "📊",
    items: ["Microsoft Excel", "Power BI"],
  },
  {
    title: "Data Science Techniques",
    icon: "🧠",
    items: ["Data Cleaning", "Data Preprocessing", "Exploratory Data Analysis (EDA)"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Platforms",
    icon: "🧩",
    items: ["GitHub", "Jupyter Notebook", "Google Colab", "Power BI Service"],
  },
];

const projects = [
  {
    title: "Weather App",
    tech: ["HTML", "CSS", "JavaScript", "API"],
    description:
      "Fetches real-time weather data including temperature, humidity, wind speed, and forecast with a responsive UI.",
    links: { github: "https://github.com/shravanijayade30/Weather-app", demo: "https://real-timeweatherapp.netlify.app/" },
  },
  {
    title: "AI Tutor",
    tech: ["React", "Node.js", "Groq API"],
    description:
      "AI-powered tutoring platform with interactive Q&A, personalized learning paths, and real-time feedback.",
    links: { github: "https://github.com/shravanijayade30/AI-Tutor", demo: "https://tutorbotai.netlify.app" },
  },
  {
    title: "Personalized medical recommendation system for disease prediction.(Ongoing)",
    tech: ["React", "TalwindCSS", "LLM"],
    description:
      "Built a system to predict diseases and suggest personalized healthcare recommendations based on symptoms.",
    links: { github: "https://github.com/shravanijayade30", demo: "health.jpg" },
  },
  {
    title: "Road Accident Data Analysis",
    tech: ["Microsoft Excel"],
    description:
      "Pivot tables, charts, and analysis of accident patterns based on road condition, vehicle type, and location.",
    links: { github: "https://github.com/shravanijayade30", demo: "road.jpg" },
  },
  {
    title: "Blinkit Sales Dashboard",
    tech: ["Power BI"],
    description:
      "Sales dashboard analyzing total sales, customer ratings, product categories, and outlet performance.",
    links: { github: "https://github.com/shravanijayade30", demo: "blinkit.jpg" },
  },
];


const socials = [
  { label: "GitHub", href: "https://github.com/shravanijayade30" },
  { label: "LinkedIn", href: "https://linkedin.com/in/shravani-jayade" },
  { label: "Email", href: "mailto:shravanijayade@example.com" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, type: "spring", stiffness: 90, damping: 18 },
  }),
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const sectionWrap =
  "relative py-20 px-6 md:px-10 lg:px-16 max-w-6xl mx-auto";

function Header({ isDark, onToggle }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16 pt-6">
        <div className="flex items-center justify-between rounded-3xl border border-white/30 bg-white/70 dark:bg-slate-950/60 backdrop-blur-xl px-5 py-3 shadow-lg">
          <span className="text-lg font-semibold tracking-tight">Portfolio</span>
          <nav className="hidden lg:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 dark:text-slate-200 hover:text-ink dark:hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            onClick={onToggle}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/60 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide transition hover:-translate-y-0.5"
          >
            <span className="h-2 w-2 rounded-full bg-accent shadow-glow" />
            {isDark ? "Light" : "Dark"} Mode
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-aurora opacity-80 dark:opacity-60" />
      <div className="absolute inset-0 hero-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/20 to-white/90 dark:from-slate-950/60 dark:via-slate-950/70 dark:to-midnight/90" />

      <div className={`${sectionWrap} pt-32 pb-28`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center"
        >
          <div>
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300"
            >
              Portfolio 
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-4 text-4xl md:text-5xl lg:text-6xl font-display"
            >
              Shravani Jayade
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-lg text-slate-600 dark:text-slate-200"
            >
              AI &amp; Data Science Student | Frontend Developer | Data Analyst
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base text-slate-600 dark:text-slate-300 max-w-xl"
            >
              Passionate about artificial intelligence, data analytics, and
              building intelligent applications that solve real-world problems
              with clarity and creativity.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="rounded-full bg-ink text-white dark:bg-accent dark:text-slate-900 px-6 py-3 text-sm font-semibold shadow-glow hover:-translate-y-0.5 transition"
              >
                View Projects
              </a>
              <a
                href="Resume019.pdf"
                download
                className="rounded-full border border-slate-300/60 dark:border-slate-600 px-6 py-3 text-sm font-semibold text-ink dark:text-white hover:-translate-y-0.5 transition"
              >
                Download Resume
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-6 flex items-center gap-4">
              <a
                href={socials[0].href}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 dark:border-slate-700 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-200 transition hover:-translate-y-0.5 hover:text-ink dark:hover:text-white"
                aria-label="GitHub"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.02c0 4.425 2.865 8.186 6.839 9.51.5.093.682-.217.682-.483 0-.238-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.159-1.11-1.468-1.11-1.468-.908-.62.069-.607.069-.607 1.004.071 1.532 1.035 1.532 1.035.892 1.53 2.341 1.088 2.91.832.091-.647.349-1.088.635-1.338-2.221-.254-4.555-1.115-4.555-4.963 0-1.096.39-1.992 1.03-2.694-.103-.254-.447-1.276.098-2.66 0 0 .84-.27 2.75 1.03a9.564 9.564 0 0 1 2.5-.336 9.56 9.56 0 0 1 2.5.336c1.91-1.3 2.75-1.03 2.75-1.03.545 1.384.201 2.406.098 2.66.64.702 1.03 1.598 1.03 2.694 0 3.857-2.337 4.706-4.565 4.955.359.31.678.92.678 1.854 0 1.337-.012 2.415-.012 2.743 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.02C22 6.484 17.523 2 12 2z"
                  />
                </svg>
              </a>
              <a
                href={socials[1].href}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 dark:border-slate-700 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-200 transition hover:-translate-y-0.5 hover:text-ink dark:hover:text-white"
                aria-label="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.602 0 4.268 2.37 4.268 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.12 20.452H4.554V9h3.57v11.452H6.12z" />
                </svg>
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-white/40 dark:border-slate-700 bg-white/60 dark:bg-slate-900/70 backdrop-blur-2xl p-6 shadow-2xl"
          >
            <div className="overflow-hidden rounded-2xl border border-white/40 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-900/60">
              <img
                src="profile.jpeg"
                alt="Shravani Jayade"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={`${sectionWrap}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
        className="grid gap-10 lg:grid-cols-[1fr_1.1fr] items-start"
      >
        <motion.div variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            About
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-display">
            Curiosity-driven, impact-focused
          </h2>
          <p className="mt-6 text-slate-600 dark:text-slate-300">
            I am a B.Tech student specializing in Artificial Intelligence and Data 
            Science with interests in web development and data analytics. 
            I have completed 3 web development projects and 4 data analysis projects,
             gaining practical experience in building applications and analyzing datasets. 
             I am looking for a challenging opportunity to apply my skills,
              learn continuously, and contribute to impactful technology solutions.
          </p>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl p-6 shadow-xl"
        >
          <h3 className="text-lg font-semibold">Education</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p>B.Tech in Artificial Intelligence &amp; Data Science (2027)</p>
            <p>P.R. Pote College of Engineering and Management, Amravati</p>
            <p>CGPA: 9.7 / 10</p>
          </div>
          <div className="mt-6 border-t border-slate-200/60 dark:border-slate-700/60 pt-4 text-sm text-slate-600 dark:text-slate-300">
            <p>
              Career objective: continue learning, innovate with purpose, and
              solve meaningful problems using data and intelligent systems.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className={`${sectionWrap} pt-10`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Skills
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-display">
            Tools &amp; expertise
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              custom={index}
              variants={fadeUp}
              className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl p-6 shadow-xl hover:-translate-y-1 transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{skill.icon}</span>
                <h3 className="text-lg font-semibold">{skill.title}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {skill.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className={`${sectionWrap}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.div variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Projects
          </p>
          
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              custom={index}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl p-6 shadow-xl"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-accent/10 via-transparent to-accentSoft/10" />
              <div className="relative">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-4 text-sm">
                  <a
                    href={project.links.github}
                    className="font-semibold text-ink dark:text-white hover:text-accent transition"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.links.demo}
                    className="text-slate-500 dark:text-slate-300 hover:text-ink dark:hover:text-white transition"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}


function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");

    const form = event.target;
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className={`${sectionWrap} pb-28`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
        className="grid gap-10 lg:grid-cols-[1fr_1.1fr]"
      >
        <motion.div variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Contact
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-display">
            Let’s build something meaningful
          </h2>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            Open to internships, collaborations, and project discussions.
          </p>
          <div className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>Email: shravanijayade@gmail.com</p>
            <p>GitHub: github.com/shravanijayade30</p>
            <p>LinkedIn: https://linkedin.com/in/shravani-jayade</p>
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          action="https://formspree.io/f/mjgaeaqk"
          method="POST"
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/40 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl p-6 shadow-xl space-y-4"
        >
          <div>
            <label className="text-xs uppercase tracking-widest text-slate-500">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="mt-2 w-full rounded-2xl border border-slate-200/70 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-slate-500">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@email.com"
              className="mt-2 w-full rounded-2xl border border-slate-200/70 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-slate-500">
              Message
            </label>
            <textarea
              rows="4"
              name="message"
              placeholder="Tell me about your project..."
              className="mt-2 w-full rounded-2xl border border-slate-200/70 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              required
            ></textarea>
          </div>
          {status === "success" && (
            <p className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
              Message Sent Successfully!
Thank you for reaching out. I will get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-300">
              Something went wrong. Please try again in a moment.
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-2xl bg-ink text-white dark:bg-accent dark:text-slate-900 py-3 text-sm font-semibold hover:-translate-y-0.5 transition disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>© 2026 Shravani Jayade. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {socials.slice(0, 2).map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="hover:text-ink dark:hover:text-white transition"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function MobileNav() {
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex gap-2 rounded-full border border-white/30 dark:border-slate-700 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl px-4 py-2 text-xs lg:hidden">
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="px-2 py-1 text-slate-600 dark:text-slate-300"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = stored ? stored === "dark" : prefersDark;
    setIsDark(shouldUseDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <div className="relative">
      <Header isDark={isDark} onToggle={() => setIsDark((prev) => !prev)} />
      <main className="space-y-4">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
