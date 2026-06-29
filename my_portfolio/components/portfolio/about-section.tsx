"use client"

import { User, GraduationCap, Code2, Languages } from "lucide-react"

const highlights = [
	{
		icon: GraduationCap,
		title: "Education",
		description: "B.S. Computer Science at Temple University (Dec 2026)",
	},
	{
		icon: Code2,
		title: "Focus Areas",
		description: "Systems Programming, Web Development, Data Structures",
	},
	{
		icon: Languages,
		title: "Languages",
		description: "Fluent in English, French, and German",
	},
]

export function AboutSection() {
	return (
		<section id="about" className="py-24 bg-muted/30">
			<div className="container mx-auto px-6">
				<div className="max-w-5xl mx-auto">
					<div className="flex items-center gap-3 mb-8">
						<div className="h-px flex-1 bg-border" />
						<h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
							About
						</h2>
						<div className="h-px flex-1 bg-border" />
					</div>

					<div className="grid lg:grid-cols-5 gap-12 items-start">
						{/* Bio */}
						<div className="lg:col-span-3 space-y-6">
							<h3 className="text-3xl font-bold text-foreground">
								Passionate about building elegant software solutions
							</h3>

							<div className="space-y-4 text-muted-foreground leading-relaxed">
								<p>
									I&apos;m a Computer Science student at Temple University with a
								 foundation in systems programming, algorithms, and web development.
								 My journey in tech started with a curiosity for how things work under
								 the hood — from operating systems to the code that powers modern web
								 applications.
								</p>
								<p>
									Beyond coding, I am a big fan of human languages, excited to connect
								 with people from different cultures. I&apos;m fluent in French, German,
								 and English. I&apos;m currently a Language Tutor at Temple University
								 not only to sharpen my language skills but also share my knowledge and
								 help others learn.
								</p>
								<p>
									I am pationate about solving problems and am always eager to learn
								 about new technologies to expand my skill set. Whether it&apos;s
								 building a personal project, contributing to open source, or
								 collaborating on a team, I thrive on creating software that makes a
								 difference.
								</p>
							</div>

							{/* Highlights */}
							<div className="grid sm:grid-cols-3 gap-4 pt-4">
								{highlights.map((item) => (
									<div
										key={item.title}
										className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
									>
										<item.icon className="h-5 w-5 text-primary mb-2" />
										<h4 className="font-medium text-foreground text-sm">
											{item.title}
										</h4>
										<p className="text-xs text-muted-foreground mt-1">
											{item.description}
										</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
