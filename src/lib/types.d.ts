export interface Project {
  priority: number
  title: string
  role: string
  description: string
  techStack: string[]
  impact: string
  livePreview?: string
  githubLink?: string
}

export interface Testimonial {
  name: string
  title?: string
  feedback: string
  createdAt: string
}
