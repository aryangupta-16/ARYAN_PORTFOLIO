"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Trophy, Zap, Database, Globe, Cpu } from "lucide-react"

const skills = {
  "Programming Languages": ["Java", "JavaScript", "Python", "TypeScript"],
  "Frameworks & Libraries": ["Node.js", "React", "Next.js", "NestJS", "MongoDB", "Express"],
  "Concepts & Technologies": ["DBMS", "OOPS", "DSA", "OS", "System Design", "CN", "REST APIs"]
}

const codingProfiles = [
  { 
    platform: "Codeforces", 
    rating: "Expert", 
    maxRating: "1616", 
    color: "from-orange-500 to-red-500",
    icon: Trophy
  },
  { 
    platform: "Codechef", 
    rating: "4 Star", 
    maxRating: "1851", 
    color: "from-green-500 to-blue-500",
    icon: Code
  },
  { 
    platform: "Leetcode", 
    rating: "Knight", 
    maxRating: "1945", 
    color: "from-yellow-500 to-orange-500",
    icon: Zap
  }
]

const achievements = [
  { icon: Database, text: "Scalable Backend APIs" },
  { icon: Globe, text: "Full-Stack Development" },
  { icon: Cpu, text: "System Architecture" }
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 relative bg-gradient-to-b from-background to-secondary/10">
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
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-8"></div>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            A passionate software engineer with expertise in full-stack development and a love for creating innovative solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Enhanced Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold mb-6 gradient-text">Who I Am</h3>
              <div className="space-y-4">
                <p className="text-lg text-foreground/80 leading-relaxed">
                  I&apos;m a passionate software developer with a strong foundation in full-stack development 
                  and a particular interest in frontend technologies. I love building clean, user-friendly 
                  interfaces and continuously learning new tools to stay current in the fast-evolving tech landscape.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Currently working as a <span className="text-primary font-semibold">Software Development Engineer</span> at{" "}
                  <span className="text-primary font-semibold">Air India Limited</span>, I specialize 
                  in developing scalable backend APIs and enhancing passenger-facing interfaces for in-flight 
                  service systems. My expertise spans across Node.js, React, Next.js, and modern web technologies.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  When I&apos;m not coding, you&apos;ll find me solving competitive programming problems on platforms 
                  like Codeforces, Codechef, and Leetcode, where I&apos;ve achieved Expert and Knight ratings respectively.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary transition-all duration-300"
                >
                  <achievement.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium text-foreground/80">{achievement.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Enhanced Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-8 gradient-text">Technical Skills</h3>
            
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="space-y-4"
              >
                <h4 className="text-xl font-semibold text-foreground/90 flex items-center gap-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                  {category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 bg-secondary text-foreground rounded-full text-sm font-medium border border-border hover:border-primary hover:bg-secondary/80 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Enhanced Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-8 gradient-text">Competitive Programming</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {codingProfiles.map((profile, index) => (
              <motion.div
                key={profile.platform}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`relative p-6 rounded-2xl bg-gradient-to-br ${profile.color} text-white overflow-hidden group`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                <div className="relative z-10">
                  <profile.icon className="w-8 h-8 mx-auto mb-4" />
                  <h4 className="text-xl font-bold mb-2">{profile.platform}</h4>
                  <p className="text-lg font-semibold mb-1">{profile.rating}</p>
                  <p className="text-sm opacity-90">Max Rating: {profile.maxRating}</p>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
} 