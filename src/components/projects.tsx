"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github, Star, Calendar, Code2 } from "lucide-react"

const projects = [
  {
    title: "SoleSeeker - Web Application",
    description: "Developed a web application for an Online Sneaker Shopping Store in collaboration with 1 peer for formulating an intuitive user interface. Implemented functionalities including User login, Filters on searches, User management, Admin dashboard, Order management, Authentication as well integration with payments resulting in a streamlined shopping experience for users.",
    techStack: ["MongoDB", "Express", "React", "Node.js", "JWT", "Stripe"],
    image: "/api/placeholder/400/250",
    link: "#", // Placeholder
    github: "#", // Placeholder
    featured: true,
    year: "2024",
    category: "Full-Stack"
  },
  {
    title: "Geeks For Geeks Automation - Web Application",
    description: "Built an automation program using Puppeteer, pdf-lib, and excel4node libraries to automate tasks on the Geeks for Geeks platform, resulting in streamlined operations and increased efficiency. Executed targeted question scraping based on specific company tags, to retrieve over 300+ questions from Geeks for Geeks and generated a comprehensive PDF file using pdf-lib for offline reference and study.",
    techStack: ["JavaScript", "Puppeteer", "pdf-lib", "excel4node", "Node.js"],
    image: "/api/placeholder/400/250",
    link: "#", // Placeholder
    github: "#", // Placeholder
    featured: false,
    year: "2023",
    category: "Automation"
  },
  {
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark/light theme switching, and a clean, professional design showcasing my skills and projects.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React"],
    image: "/api/placeholder/400/250",
    link: "#", // Placeholder
    github: "#", // Placeholder
    featured: true,
    year: "2024",
    category: "Frontend"
  }
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-20 relative bg-gradient-to-b from-secondary/10 to-background">
      {/* Background Elements */}
      <div className="absolute inset-0 tech-grid opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-8"></div>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Here are some of the projects I&apos;ve worked on, showcasing my skills in full-stack development and problem-solving
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary transition-all duration-500 card-hover ${
                project.featured ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center glow">
                      <span className="text-white font-bold text-2xl">
                        {project.title.split(' ')[0].charAt(0)}
                      </span>
                    </div>
                    {project.featured && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center"
                      >
                        <Star className="w-3 h-3 text-white fill-current" />
                      </motion.div>
                    )}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Project Meta */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-xs font-medium text-foreground/80 rounded-full border border-border">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-xs font-medium text-foreground/80 rounded-full border border-border flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors flex-1 pr-4">
                    {project.title}
                  </h3>
                  <div className="flex space-x-2">
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-secondary hover:bg-secondary/80 transition-all duration-300 hover:shadow-lg"
                    >
                      <Github className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-secondary hover:bg-secondary/80 transition-all duration-300 hover:shadow-lg"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>

                <p className="text-foreground/70 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground/60">
                    <Code2 className="w-4 h-4" />
                    <span>Tech Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 bg-secondary/50 text-foreground/80 rounded-full text-xs font-medium border border-border hover:border-primary transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* View Project Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 group-hover:from-purple-600 group-hover:to-pink-600"
                >
                  View Project
                </motion.button>
              </div>

              {/* Hover Effect Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.a
            href="https://github.com/aryangupta"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            <span>View More on GitHub</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
} 