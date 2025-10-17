import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Github, Link as LinkIcon } from "lucide-react";

const projects = [
  {
    id: "project-1",
    title: "E-commerce Platform",
    description: "A full-featured e-commerce site with product listings, user authentication, and a Stripe-integrated checkout process. Built with Next.js and Tailwind CSS.",
    tags: ["Next.js", "React", "Stripe", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-2",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates using Firebase. Features drag-and-drop boards and user assignments.",
    tags: ["React", "Firebase", "Tailwind CSS", "Zustand"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "project-3",
    title: "Portfolio Website",
    description: "A personal portfolio site to showcase projects and skills. Designed to be fast, responsive, and SEO-friendly using modern web technologies.",
    tags: ["Next.js", "TypeScript", "Shadcn UI", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function Projects() {
  const projectImages = PlaceHolderImages.filter(p => p.id.startsWith('project-'));

  return (
    <section id="projects" className="w-full">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight text-primary">
            My Projects
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed mt-2">
            Here are some of the projects I've worked on.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const image = projectImages.find(img => img.id === project.id);
            return (
              <Card key={project.id} className="overflow-hidden flex flex-col bg-card/50 hover:bg-card hover:-translate-y-1 transition-all duration-300">
                {image && (
                  <Image
                    src={image.imageUrl}
                    width={600}
                    height={400}
                    alt={project.title}
                    data-ai-hint={image.imageHint}
                    className="w-full h-48 object-cover"
                  />
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription className="h-12">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between pt-2">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button variant="outline" className="w-full">
                        <LinkIcon className="mr-2 h-4 w-4" /> Live Demo
                      </Button>
                    </Link>
                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button variant="secondary" className="w-full">
                        <Github className="mr-2 h-4 w-4" /> GitHub
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
