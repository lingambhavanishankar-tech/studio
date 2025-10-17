import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Rocket, Server } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code className="h-6 w-6 text-primary" />,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    icon: <Server className="h-6 w-6 text-primary" />,
    skills: ["Node.js", "Express", "Python", "Flask", "REST APIs", "GraphQL"],
  },
  {
    title: "Databases & DevOps",
    icon: <Database className="h-6 w-6 text-primary" />,
    skills: ["PostgreSQL", "MongoDB", "Firebase", "Docker", "Git", "Vercel"],
  },
  {
    title: "Other Skills",
    icon: <Rocket className="h-6 w-6 text-primary" />,
    skills: ["Agile Methodologies", "JIRA", "System Design", "Problem Solving"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="w-full">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight text-primary">
            Technical Skills
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed mt-2">
            A collection of technologies and tools I work with.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="bg-card/50 hover:bg-card hover:-translate-y-1 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                {category.icon}
                <CardTitle>{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
