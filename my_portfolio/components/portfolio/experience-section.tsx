"use client"

import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "work",
    title: "Lab Technician",
    company: "Panoplia Laboratories",
    location: "Cambridge, MA",
    period: "June 2025 - August 2025",
    description: [
      "Developed AI prompting techniques for research applications",
      "Developed wet-lab safety work skills and protocols",
    ],
  },
  {
    type: "work",
    title: "Conversation Partner / Language Tutor",
    company: "Temple University",
    location: "Philadelphia, PA",
    period: "September 2025 - Present",
    description: [
      "Facilitate weekly multilingual conversation sessions in French, German, and English",
      "Guide students in understanding grammar, vocabulary, and pronunciation",
      "Coordinate language table schedules and create inclusive learning environments",
    ],
  },
  {
    type: "work",
    title: "Substitute Aide",
    company: "Fox Chase Cancer Center",
    location: "Philadelphia, PA",
    period: "August 2024 - Present",
    description: [
      "Managed structured schedules and coordinated group activities",
      "Communicated clearly with staff and parents",
      "Maintained organized task workflows",
    ],
  },
]

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Temple University",
    location: "Philadelphia, PA",
    period: "Expected December 2026",
    gpa: "3.32",
  },
  {
    degree: "Associate of Arts in Liberal Arts",
    school: "Community College of Philadelphia",
    location: "Philadelphia, PA",
    period: "December 2023",
    gpa: "3.78",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Experience
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Work Experience */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Work Experience</h3>
              </div>

              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="relative pl-6 border-l-2 border-border hover:border-primary transition-colors"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                    
                    <div className="pb-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                        <h4 className="font-semibold text-foreground">{exp.title}</h4>
                        <span className="text-xs text-muted-foreground font-medium">
                          {exp.period}
                        </span>
                      </div>
                      
                      <p className="text-sm text-primary mb-2">
                        {exp.company} • {exp.location}
                      </p>
                      
                      <ul className="space-y-1">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1.5">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Education</h3>
              </div>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                      <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                      <span className="text-xs text-muted-foreground font-medium">
                        {edu.period}
                      </span>
                    </div>
                    
                    <p className="text-sm text-primary mb-2">
                      {edu.school} • {edu.location}
                    </p>
                    
                    <p className="text-sm text-muted-foreground">
                      GPA: <span className="text-foreground font-medium">{edu.gpa}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* Relevant Coursework */}
              <div className="mt-8 p-5 rounded-xl bg-muted/50 border border-border hover:border-primary/50 transition-colors">
                <h4 className="font-semibold text-foreground mb-3">Relevant Coursework</h4>
                <div className="flex flex-wrap gap-2">
                  {["Data Structures & Algorithms", "Operating Systems", "Computer Systems", "Software Design"].map(
                    (course) => (
                      <span
                        key={course}
                        className="px-3 py-1.5 text-xs font-medium rounded-full bg-background border border-border text-muted-foreground hover:border-primary/50 transition-colors"
                      >
                        {course}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
