"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, MapPin, GraduationCap, Briefcase, Building2, Award, Code2, Rocket } from "lucide-react"

const experience = [
  {
    type: "work",
    title: "Software Development Engineer",
    company: "Air India Limited",
    location: "New Delhi, India",
    period: "August 2024 - Present",
    description: [
      "Engineered scalable backend APIs and contributed to the frontend for in-flight service systems using Node.js, NestJS, React, and Next.js.",
      "Developed a secure proxy server to manage connectivity flows and real-time Wi-Fi provisioning, enabling seamless onboard internet access for passengers.",
      "Enhanced passenger-facing interfaces with smooth animations, performance tuning, and PWA features, significantly improving the user experience on low-bandwidth networks.",
      "Implemented a robust CI/CD pipeline using Docker and GitHub Actions for streamlined deployments and testing.",
      "Collaborated with cross-functional teams to deliver reliable, high-performance applications powering modern in-flight entertainment and connectivity systems."
    ],
    technologies: ["Node.js", "NestJS", "React", "Next.js", "Docker", "GitHub Actions"],
    icon: Building2,
    color: "from-blue-500 to-purple-600"
  },
  {
    type: "work",
    title: "Software Development Engineer Intern",
    company: "Quadrafort Technologies",
    location: "Remote",
    period: "June 2023 - July 2023",
    description: [
      "Designed and implemented responsive web pages and an intuitive admin dashboard for the Quadra Assist web application using Next.js.",
      "Utilized MongoDB to efficiently manage the admin dashboard's data, developing key functionalities for creating, editing, and deleting requests.",
      "Significantly enhanced user experience and engagement through improved interface design and functionality."
    ],
    technologies: ["Next.js", "MongoDB", "React"],
    icon: Code2,
    color: "from-green-500 to-blue-600"
  }
]

const education = [
  {
    type: "education",
    title: "B.Tech in Information Technology",
    institution: "Delhi Technological University",
    location: "New Delhi, India",
    period: "2020 - 2024",
    description: "Graduated with a CGPA of 9.14/10",
    technologies: ["Computer Science", "Information Technology", "Software Engineering"],
    icon: GraduationCap,
    color: "from-purple-500 to-pink-600"
  },
  {
    type: "education",
    title: "CBSE Class XII",
    institution: "Apeejay School, Pitampura",
    location: "Delhi, India",
    period: "2020",
    description: "Graduated with 93% marks",
    technologies: ["Science", "Mathematics", "Computer Science"],
    icon: Award,
    color: "from-orange-500 to-red-600"
  }
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const timelineItems = [...experience, ...education].sort((a, b) => {
    const getYear = (period: string) => {
      const year = period.match(/\d{4}/)
      return year ? parseInt(year[0]) : 0
    }
    return getYear(b.period) - getYear(a.period)
  })

  return (
    <section id="experience" className="py-20 relative bg-gradient-to-b from-background to-secondary/10">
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
            <span className="gradient-text">Experience & Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-8"></div>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            My professional journey and academic background that shaped my expertise in software development
          </p>
        </motion.div>

        <div className="relative">
          {/* Enhanced Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/60 to-primary/20 rounded-full"></div>

          <div className="space-y-16">
            {timelineItems.map((item, index) => (
              <motion.div
                key={`${item.type}-${index}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 md:gap-12`}
              >
                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl"></div>
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`flex-1 bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-500 card-hover ${
                    index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'
                  }`}
                >
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-4 text-foreground/70">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          <span className="font-medium">
                            {'company' in item ? item.company : item.institution}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full border border-border">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground/80">{item.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-3 mb-6">
                    {Array.isArray(item.description) ? (
                      item.description.map((desc: string, descIndex: number) => (
                        <motion.p
                          key={descIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: index * 0.2 + descIndex * 0.1 }}
                          className="text-foreground/80 leading-relaxed flex items-start gap-3"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{desc}</span>
                        </motion.p>
                      ))
                    ) : (
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="text-foreground/80 leading-relaxed flex items-start gap-3"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{item.description}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Technologies */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground/60">
                      <Rocket className="w-4 h-4" />
                      <span>Technologies & Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.5, delay: index * 0.2 + techIndex * 0.05 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="px-3 py-1 bg-secondary/50 text-foreground/80 rounded-full text-sm font-medium border border-border hover:border-primary transition-all duration-300"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.a
            href="/Aryan_resume_dtu_1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300"
          >
            <Briefcase className="w-5 h-5" />
            <span>Download Full Resume</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
} 