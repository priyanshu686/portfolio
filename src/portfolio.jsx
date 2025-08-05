import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import pic from "./assets/pic.jpg"


export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle theme and save to localStorage
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Apply theme on mount and when isDarkMode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  // Check for saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
    }
  }, []);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${
      isDarkMode
        ? "bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100"
        : "bg-gradient-to-br from-blue-50 to-white text-gray-900"
    } px-6 py-10 font-inter`}>
      <div className="flex justify-end mb-6">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>

      <section className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center mb-8"
        >
          <img
            src={pic}
            alt="Profile"
            className="w-40 h-40 rounded-full border-4 border-blue-500 dark:border-blue-400 shadow-xl object-cover ring-2 ring-offset-2 ring-blue-300 dark:ring-blue-600"
          />
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            Hi, I'm <span className="text-blue-600 dark:text-blue-400">Priyanshu Bindal</span>
          </h1>
          <p className="text-xl mt-4 text-gray-600 dark:text-gray-300 font-medium">
            Computer Science Graduate | Aspiring Software Developer
          </p>
          <div className="mt-6 flex justify-center gap-6 text-blue-600 dark:text-blue-400">
            <a
              href="mailto:bindalpriyanshu6@gmail.com"
              className="hover:underline font-medium transition-colors"
            >
              bindalpriyanshu6@gmail.com
            </a>
            <a
              href="https://github.com/priyanshu686"
              target="_blank"
              className="hover:underline font-medium transition-colors"
            >
              GitHub
            </a>
            <a
              href="www.linkedin.com/in/priyanshu-bindal-0a59002b4"
              target="_blank"
              className="hover:underline font-medium transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-6 text-blue-700 dark:text-blue-400">
            Skills
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700 dark:text-gray-200">
            {["Java, Python, C++", "HTML, CSS, JavaScript, React", "Node.js, Express, MongoDB", "Git & GitHub, VS Code, Firebase", "MySQL, MongoDB"].map(
              (skill, idx) => (
                <li
                  key={idx}
                  className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  {skill}
                </li>
              )
            )}
          </ul>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-6 text-blue-700 dark:text-blue-400">
            Projects
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "E-Commerce Web App",
                stack: "React, Node.js, MongoDB",
                desc: "Full-stack e-commerce platform with user authentication and Add to Cart Feature.",
                url: "https://github.com/priyanshu686/Art-and-Craft-Ecommerce",
              },
              {
                title: "DevTinder",
                stack: "React, Node.js, MongoDB",
                desc: "Full stack social discovery Web App to find Develops in all over the world and have connection with them",
                url: "https://github.com/priyanshu686/devTinder",
              },
              {
                title: "Online Leaning Web App",
                stack: "React, Node.js, MongoDB , gemini API",
                desc: "Full stack e-learning platform with MCQ question and Notes",
                url: "https://github.com/priyanshu686/EDGenie",
              },
            ].map((project, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03 }}
                className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {project.stack}
                </p>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  {project.desc}
                </p>
                <a
                  href={project.url}
                  target="_blank"
                  className="text-blue-600 dark:text-blue-400 underline inline-block mt-3 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  View Code
                </a>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-6 text-blue-700 dark:text-blue-400">
            Education
          </h2>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 border border-gray-100 dark:border-gray-700">
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                B.Tech in Computer Science & Engineering
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Chitkara University, 2022 - 2026 | CGPA: 7.89/10
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 border border-gray-100 dark:border-gray-700">
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Higher Secondary Education (Class 12)
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sahibzada Ajit Singh Academy Ropar, CBSE | Year: 2022 | Percentage: 80%
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6 text-blue-700 dark:text-blue-400">
            Contact
          </h2>
          <div className="space-y-3 text-gray-700 dark:text-gray-200">
            <p>
              Email:{" "}
              <a
                href="mailto:bindalpriyanshu6@gmail.com"
                className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                bindalpriyanshu6@gmail.com
              </a>
            </p>
            <p>
              LinkedIn:{" "}
              <a
                href="www.linkedin.com/in/priyanshu-bindal-0a59002b4"
                className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                linkedin.com/in/priyanshu-bindal-0a59002b4
              </a>
            </p>
            <p>
              GitHub:{" "}
              <a
                href="https://github.com/priyanshu686"
                className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                github.com/priyanshu686
              </a>
            </p>
          </div>
        </motion.section>
      </section>
    </main>
  );
}