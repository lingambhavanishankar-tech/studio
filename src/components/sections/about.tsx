import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="w-full">
      <div className="grid items-center justify-center gap-6 text-center">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight text-primary">
            About Me
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            I am a dedicated IT professional with a strong foundation in software development and problem-solving. My passion for technology drives me to continuously learn and adapt to new challenges. I have experience in developing full-stack applications with a focus on creating seamless user experiences and robust back-end systems. I thrive in collaborative environments and am committed to delivering high-quality, efficient, and maintainable code.
          </p>
        </div>
        <div className="flex justify-center">
            <a href="/shankar-resume.pdf" download>
                <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
