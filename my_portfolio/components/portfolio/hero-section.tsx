"use client"

import { ArrowDown, FileText, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <p className="text-primary font-medium tracking-wide uppercase text-sm">
              Hello, I&apos;m
            </p>

            {/* profile image: absolute on large screens, centered above content on small */}
            <div className="lg:hidden flex justify-center">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border overflow-hidden">
                <img
                  src="/profile.jpeg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* far-right image for large screens */}
            <div className="hidden lg:block">
              <div className="absolute right-8 top-1/2 -translate-y-1/2 w-64 h-64 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border overflow-hidden">
                <img
                  src="/profile.jpeg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute right-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-2xl border border-primary/30 -z-10" />
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground text-balance">
              Serge Ehinnou
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground font-light max-w-2xl text-pretty">
              Student{" "}
              <span className="text-foreground/40">•</span>{" "}
              Software Engineer{" "}
            </p>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Passionate about solving problems and helping people. Currently pursuing a B.S. in Computer Science at Temple University.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button asChild size="lg" className="group">
                <Link href="#contact">
                  Get in Touch
                  <Mail className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-4 w-4" />
                  Resume
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <Link
                href="https://github.com/Serge-EH77"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href="https://linkedin.com/in/serge-ehinnou"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link
                href="mailto:serge.ehinnou@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowDown className="h-5 w-5" />
          <span className="sr-only">Scroll down</span>
        </Link>
      </div>
    </section>
  )
}
