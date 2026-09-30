"use client";

import { motion } from "framer-motion";

import { Download, ExternalLink, Mail, Moon, Sun } from "lucide-react";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const projects = [
  {
    title: "SQL Data Warehouse — SQL Server, T-SQL, ETL, Dimensional Modelling ",
    description:
      "Built an end-to-end data warehouse using Bronze–Silver–Gold architecture with ETL pipelines, data transformation, quality testing, and analytical reporting.",
    tech: ["SQL Server", "T-SQL", "ETL", "Data Warehousing", "Dimensional Modelling"],
    link: "https://github.com/aryangrover7/sql-data-warehouse-project",
  },
  {
    title: "AQI Prediction using ML & DL",
    description:
      "Predicted PM2.5 levels across Indian metro cities using Machine Learning, Deep Learning, and ensemble models.",
    tech: ["Python", "LSTM", "Scikit-learn", "Pandas"],
    link: "https://github.com/aryangrover7/AQI-Prediction",
  },
  {
    title: "CityLife Insurance Dashboard",
    description:
      "Power BI dashboard for regional insurance sales analytics and advisor insights.",
    tech: ["Power BI", "DAX", "Analytics"],
    link: "https://github.com/aryangrover7/CityLife_Dashboard",
  },
  {
    title: "Wealth Compass Dashboard",
    description:
      "Personal finance dashboard tracking spending, balances, and monthly trends.",
    tech: ["Power BI", "Finance", "Visualization"],
    link: "https://github.com/aryangrover7/Wealth_Dashboard",
  },
  {
    title: "LLM Document QA System",
    description:
      "PDF question-answering system using embeddings and vector search.",
    tech: ["Python", "FAISS", "Streamlit"],
    link: "https://github.com/aryangrover7/LLM-Based-Document-Text-Summarization-System",
  },
  {
    title: "Web Scraping & Data Extraction",
    description:
      "Automated extraction and cleaning of structured data from public websites.",
    tech: ["Python", "BeautifulSoup", "Pandas"],
    link: "https://github.com/aryangrover7/Web-Scraping-and-Structured-Data-Extraction-using-Python",
  },
];

const skills = [
  "Python",
  "SQL",
  "Excel",
  "Power BI",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "HTML/CSS",
  "JavaScript",
  "Git & GitHub",
  "API Integration",
  "Prompt Engineering",
  "Basic Chatbot Development",
  "FAISS",
  "Streamlit",
  "Machine Learning",
  "Supervised Learning",
];

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
      <div className="fixed inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-1/3 h-96 w-96 rounded-full bg-purple-700 blur-3xl" />
      </div>

      <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-white/70 dark:bg-black/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-semibold tracking-wide">Aryan</h1>

          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-purple-500 transition">
              About
            </a>
            <a href="#projects" className="hover:text-purple-500 transition">
              Projects
            </a>
            <a href="#resume" className="hover:text-purple-500 transition">
              Resume
            </a>
            <a href="#contact" className="hover:text-purple-500 transition">
              Contact
            </a>

            <button
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="rounded-full border border-white/10 p-2 hover:bg-purple-600/20 transition"
            >
              {resolvedTheme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>
          </div>
        </div>
      </nav>

      <section className="mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-purple-500 font-medium tracking-widest uppercase">
            Portfolio
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Data Analyst focused on dashboards, automation, AI tools, and
            practical analytics.
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
            Building modern analytical tools using Python, Power BI, Machine
            Learning, and LLM-powered systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-purple-600 px-6 py-3 text-white transition hover:bg-purple-700"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 px-6 py-3 transition hover:border-purple-500"
            >
              <Download size={18} />
              View Resume
            </a>
          </div>

          <div className="mt-10 flex gap-5">
            <a
              href="https://github.com/aryangrover7"
              target="_blank"
              className="hover:text-purple-500 transition"
            >
              <span className="text-purple-500">GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/aryangrover7"
              target="_blank"
              className="hover:text-purple-500 transition"
            >
              <span className="text-purple-500">LinkedIn</span>
            </a>

            <a
              href="mailto:aryangrover077@gmail.com"
              className="hover:text-purple-500 transition"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold">About Me</h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            I’m Aryan, a B.Tech CSE student specializing in Big Data Analytics.
            I enjoy building practical analytical tools, AI-powered systems,
            dashboards, and automation workflows that solve real-world problems.
          </p>
        </motion.div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold">Featured Projects</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-neutral-200 bg-white/50 dark:border-neutral-800 dark:bg-neutral-900/50 backdrop-blur-xl p-8 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold">{project.title}</h3>

                  <a
                    href={project.link}
                    target="_blank"
                    className="text-purple-500 hover:scale-110 transition"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>

                <p className="mt-4 text-neutral-600 dark:text-neutral-400 leading-7">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-purple-600/10 px-4 py-2 text-sm text-purple-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold">Skills</h2>

          <div className="mt-10 flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-full border border-neutral-300 dark:border-neutral-700 px-5 py-3 text-sm hover:border-purple-500 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="resume" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-10 backdrop-blur-xl"
        >
          <h2 className="text-3xl font-bold">Resume</h2>

          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            Download the latest version of my resume.
          </p>

          <a
            href="/resume.pdf"
            download
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-white hover:bg-purple-700 transition"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold">Contact</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <a
              href="mailto:aryangrover077@gmail.com"
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 hover:border-purple-500 transition"
            >
              <Mail className="mb-4 text-purple-500" />
              <p className="font-medium">Email</p>
              <p className="mt-2 text-neutral-600 dark:text-neutral-400 break-all">
                aryangrover077@gmail.com
              </p>
            </a>

            <a
              href="https://github.com/aryangrover7"
              target="_blank"
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 hover:border-purple-500 transition"
            >
              <span className="mb-4 text-purple-500 block">GitHub</span>
              <p className="font-medium">GitHub</p>
              <p className="mt-2 text-neutral-600 dark:text-neutral-400">
                github.com/aryangrover7
              </p>
            </a>

            <a
              href="https://linkedin.com/in/aryangrover7"
              target="_blank"
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 hover:border-purple-500 transition"
            >
              <span className="mb-4 text-purple-500 block">LinkedIn</span>
              <p className="font-medium">LinkedIn</p>
              <p className="mt-2 text-neutral-600 dark:text-neutral-400">
                linkedin.com/in/aryangrover7
              </p>
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-neutral-200 dark:border-neutral-800 py-10 text-center text-neutral-500">
        Built by Aryan using Next.js, Tailwind CSS, and Framer Motion.
      </footer>
    </main>
  );
}
