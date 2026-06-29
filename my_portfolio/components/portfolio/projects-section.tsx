"use client"

import { FaGithub } from "react-icons/fa"
import { ExternalLink, Terminal, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const projects = [
  {
    title: "Custom Linux Shell",
    description:
      "A fully functional command-line shell built in C on Linux, featuring command parsing, execution, process creation using fork() and exec() system calls, built-in commands, and comprehensive error handling.",
    tech: ["C", "Linux", "System Calls", "Process Management"],
    icon: Terminal,
    github: "https://github.com/Serge-EH77",
  },
  {
    title: "Card Trick Web Game",
    description:
      "An interactive web-based card trick game that predicts a user's selected card using deterministic card-shuffling logic. Features dynamic DOM manipulation, event-driven UI, responsive design with animations, and optimized state management.",
    tech: ["JavaScript", "HTML", "CSS", "DOM Manipulation"],
    icon: Gamepad2,
    github: "https://github.com/Serge-EH77",
    demo: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Projects
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            A selection of projects that showcase my skills in systems programming and web development.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <project.icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <Button asChild variant="ghost" size="icon" className="h-8 w-8">
                        <Link href={project.github} target="_blank" rel="noopener noreferrer">
                          <FaGithub className="h-4 w-4" />
                          <span className="sr-only">GitHub</span>
                        </Link>
                      </Button>
                    )}
                    {project.demo && (
                      <Button asChild variant="ghost" size="icon" className="h-8 w-8">
                        <Link href="https://trick21.vercel.app/game.html" target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          <span className="sr-only">Live Demo</span>
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="https://github.com/Serge-EH77" target="_blank" rel="noopener noreferrer">
                <FaGithub className="mr-2 h-4 w-4" />
                View More on GitHub
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
