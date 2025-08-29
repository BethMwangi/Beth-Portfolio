import ProjectChip from "./components/ui/ProjectChip";
import StyledButton from "./components/ui/StyledButton";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DownloadIcon from "@mui/icons-material/Download";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { Heart } from "lucide-react";

import Image from "next/image";

export default function Portfolio() {
  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "JavaScript",
    "HTML/CSS",
    "Node.js",
    "Git",
    "Figma",
    "Responsive Design",
    "UI/UX",
    "API Integration",
  ];

  const projects = [
    {
      title: "E-Commerce Dashboard",
      description:
        "A modern admin dashboard with analytics, product management, and real-time updates.",
      tech: ["React", "Next.js", "TypeScript", "Tailwind"],
      image: "/modern-ecommerce-dashboard.png",
      link: "#",
    },
    {
      title: "Recipe App",
      description:
        "Beautiful recipe discovery app with meal planning and shopping list features.",
      tech: ["React", "TypeScript", "Framer Motion", "Supabase"],
      image: "/recipe-app-interface-with-food-photos.png",
      link: "#",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task manager with real-time updates and team workspace features.",
      tech: ["Next.js", "Tailwind CSS", "Socket.io", "MongoDB"],
      image: "/task-management-app.png",
      link: "#",
    },
  ];

  const workExperience = [
    {
      period: "2024 — PRESENT",
      title: "Senior Frontend Engineer, Accessibility",
      company: "Klaviyo",
      description:
        "Build and maintain critical components used to construct Klaviyo's frontend, across the whole product. Work closely with cross-functional teams, including developers, designers, and product managers, to implement and advocate for best practices in web accessibility.",
      technologies: ["JavaScript", "TypeScript", "React", "Storybook"],
    },
    {
      period: "2018 — 2024",
      title: "Lead Engineer",
      company: "Upstatement",
      description:
        "Build, style, and ship high-quality websites, design systems, mobile apps, and digital experiences for a diverse array of projects for clients including Harvard Business School, Everytown for Gun Safety, Pratt Institute, Koala Health, Vanderbilt University, The 19th News, and more. Provide leadership within engineering department through close collaboration, knowledge shares, and spearheading the development of internal tools.",
      technologies: [
        "JavaScript",
        "TypeScript",
        "HTML & CSS",
        "React",
        "Next.js",
        "React Native",
        "WordPress",
        "Contentful",
        "Node.js",
        "PHP",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-card via-background to-card/50">
        <div className="absolute inset-0 bg-[url('/subtle-geometric-pattern-in-light-pink.png')] opacity-5"></div>

        <div
          className="
    pointer-events-none
    absolute right-0
    bottom-0
    h-[620px]            
    w-[100px]            
    bg-violet-400 opacity-70
    rounded-tl-[2.5rem]   
   z-10
  "
        />

        {/* Short pink rectangle */}
        <div
          className="pointer-events-none absolute right-2 bottom-[-20px] bg-pink-300 opacity-70 z-0"
          style={{
            height: "1200px",
            width: "90px",
            borderRadius: "1.5rem 0 0 1.5rem",
            transform: "rotate(90deg) translateY(15%)",
            transformOrigin: "bottom right",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-20 z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
                  Beth Mwangi
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground mb-4 text-pretty">
                  Full Stack Developer
                </p>
                <p className="text-lg text-foreground/80 mb-8 text-pretty">
                  Experienced full-stack software engineer with over 7 years of
                  developing scalable web platforms, backend APIs, and
                  automation systems in fintech, HR tech, and manufacturing
                  industries. Skilled in leading cross-functional teams,
                  integrating third-party APIs, and creating clean, reusable
                  architecture using Python, Django, Vue.js, and Next.js.
                  Proficient in transforming business needs into technical
                  solutions that boost efficiency, reduce manual effort, and
                  support growth. Let&apos;s build something amazing together!
                  ✨
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="#projects" style={{ textDecoration: "none" }}>
                  <StyledButton
                    colorVariant="primary"
                    startIcon={<FavoriteBorderIcon />}
                    size="large"
                  >
                    View My Work
                  </StyledButton>
                </a>
                <StyledButton
                  colorVariant="secondary"
                  href="/resume.pdf"
                  download
                  startIcon={<DownloadIcon />}
                  size="large"
                >
                  Download Resume
                </StyledButton>
              </div>

              <div className="flex gap-4">
                <div className="flex gap-6 pt-4">
                  <a
                    href="https://github.com/bethmwangi"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon sx={{ fontSize: 28, color: "#374151" }} />
                  </a>
                  <a
                    href="https://linkedin.com/in/bethmwangi"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedInIcon sx={{ fontSize: 28, color: "#374151" }} />
                  </a>
                  <a href="mailto:wanjikumwangib@gmail.com">
                    <EmailIcon sx={{ fontSize: 28, color: "#374151" }} />
                  </a>
                </div>
              </div>
            </div>
            <Image
              src="/Beth.png"
              alt="Profile"
              width={400}
              height={600}
              className="object-cover"
              style={{
                width: "480px",
                height: "600px",
                maxWidth: "100%",
                marginLeft: "auto",
                display: "block",
              }}
              priority
            />
          </div>
        </div>
      </header>

      {/* Work Experience Section */}
      <section className="py-20 px-6 bg-slate-900 relative overflow-hidden">
      
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
            Work Experience
          </h2>

          <div className="space-y-12">
            {/* Experience Item 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
              <div className="lg:col-span-1">
                <p className="text-slate-400 font-medium text-sm tracking-wider">
                  2025 — PRESENT
                </p>
              </div>
              <div className="lg:col-span-3">
                <h3 className="text-xl font-bold text-white mb-2">
                  Lead Full Stack Consultant, Burn Manufacturing, Nairobi, Kenya
                  ↗
                </h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Build and maintain critical features that enable
                  administrators to track production workflows for multiple
                  product lines, including Ecoa and Electric cookstoves, from
                  manufacturing to assembly and customer delivery.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Vercel", "TypeScript", "Next.js", "AWS", "Git"].map(
                    (tech) => (
                      <ProjectChip key={tech} label={tech} />
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
              <div className="lg:col-span-1">
                <p className="text-slate-400 font-medium text-sm tracking-wider">
                  2023 — 2024
                </p>
              </div>
              <div className="lg:col-span-3">
                <h3 className="text-xl font-bold text-white mb-2">
                  Senior Full Stack Developer, Kodally IT Hub ↗
                </h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Led the development of a leave management system using Django
                  REST Framework and Vue.js, which was adopted by 20,000+
                  employees across 20+ departments, reducing HR workload by 30%
                  and cutting request turnaround time from 3 days to under 1
                  hour.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python3",
                    "DjangoREST,",
                    "JavaScript",
                    "TypeScript",
                    "HTML & CSS",
                    "TailwindCSS,",
                    "Vue.js",
                    "Nuxt.js",
                    "PowerBI,",
                    "Pandas,",
                    "MySQL,",
                    "PostgreSQL",
                    "Docker",
                    "AWS",
                  ].map((tech) => (
                    <ProjectChip key={tech} label={tech} />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
              <div className="lg:col-span-1">
                <p className="text-slate-400 font-medium text-sm tracking-wider">
                  2021 — 2022
                </p>
              </div>
              <div className="lg:col-span-3">
                <h3 className="text-xl font-bold text-white mb-2">
                  Full Stack Developer, Crowdfavorite, Las Vegas ↗
                </h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Developed a Laravel custom web application that enables
                  non-technical users to easily submit acceptance videos for The
                  National Academy of Television Arts & Sciences
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "JavaScript",
                    "TypeScript",
                    "HTML & CSS",
                    "Laravel",
                    "Git",
                    "MySQL",
                    "React Native",
                    "WordPress",
                    "PHP",
                  ].map((tech) => (
                    <ProjectChip key={tech} label={tech} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separator Section */}
      <section className="py-16 px-6 relative overflow-hidden bg-gradient-to-br from-card via-background to-card/50">
        <div className="absolute inset-0 bg-[url('/subtle-geometric-pattern-in-light-pink.png')] opacity-5"></div>
        <div className="absolute top-8 left-16 w-12 h-12 bg-violet-400 rounded-full opacity-60"></div>
        <div className="absolute top-20 right-24 w-10 h-10 bg-orange-300 rotate-45 opacity-50"></div>
        <div className="absolute bottom-12 left-1/3 w-14 h-14 bg-emerald-300 rounded-full opacity-55"></div>
        <div className="absolute bottom-16 right-16 w-8 h-8 bg-yellow-300 rotate-12 opacity-65"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            Ready to Collaborate?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 text-pretty">
            I am always excited to work on new projects and bring creative ideas
            to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <StyledButton
              colorVariant="primary"
              href="mailto:hello@example.com"
              startIcon={<EmailIcon />}
              size="large"
            >
              Let us Chat
            </StyledButton>
            <StyledButton
              colorVariant="secondary"
              href="/resume.pdf"
              download
              startIcon={<DownloadIcon />}  
              size="large"
            >
              View Resume
            </StyledButton>
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <section
        id="projects"
        className="py-10 px-6 bg-slate-900 relative overflow-hidden"
      >
        <div className="absolute top-10 left-10 w-16 h-46 bg-violet-500 rounded-full opacity-80"></div>
        <div className="absolute top-32 right-20 w-12 h-12 bg-orange-400 rotate-45 opacity-70"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-emerald-400 rounded-full opacity-60"></div>
        <div className="absolute bottom-32 right-10 w-14 h-14 bg-yellow-400 rotate-12 opacity-75"></div>
        <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-pink-400 rounded-full opacity-80"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance text-white">
            My Work
          </h2>
          <p className="text-center text-slate-300 mb-12 text-pretty">
            A showcase of my recent work and creative solutions
          </p>

          <div className="space-y-16">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Project Image Card */}
                <div className="flex-1 relative group">
                  <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-3xl">
                    <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={600}
                        height={256}
                        className="w-full h-64 object-cover"
                        style={{ width: "100%", height: "16rem", objectFit: "cover" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex-1 text-center lg:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 mb-6 text-lg leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-6">
                    {project.tech.map((tech) => (
                      <ProjectChip key={tech} label={tech} />
                    ))}
                  </div>
                  {/* <Button asChild className="bg-violet-600 hover:bg-violet-700">
                    <a href={project.link} className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Project
                    </a>
                  </Button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground mb-4">
            Made with <Heart className="w-4 h-4 inline text-primary" /> and lots
            of coffee
          </p>
          <div className="flex justify-center gap-6 pt-2">
            <a
              href="https://github.com/bethmwangi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon sx={{ fontSize: 24, color: "#374151" }} />
            </a>
            <a
              href="https://linkedin.com/in/bethmwangi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon sx={{ fontSize: 24, color: "#374151" }} />
            </a>
            <a href="mailto:wanjikumwangib@gmail.com">
              <EmailIcon sx={{ fontSize: 24, color: "#374151" }} />
            </a>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          © 2025 Beth. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
