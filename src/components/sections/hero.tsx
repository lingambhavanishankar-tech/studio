import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <section id="home" className="relative w-full h-[90vh] min-h-[700px] flex items-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-card/50 to-background">
      <div className="container px-4 md:px-6 z-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-4 text-center lg:text-left items-center lg:items-start">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-white to-primary/80">
                Shankar
              </h1>
              <p className="text-2xl font-medium text-primary">IT Professional</p>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                A passionate developer specializing in building modern, responsive, and scalable web applications.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="#projects">
                <Button size="lg">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button size="lg" variant="secondary">
                  Contact Me
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center space-y-4">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                width={300}
                height={300}
                alt={profileImage.description}
                data-ai-hint={profileImage.imageHint}
                className="rounded-full object-cover border-4 border-primary/50 shadow-2xl shadow-primary/10"
                priority
              />
            )}
            <div className="text-center text-muted-foreground space-y-1 pt-2">
                <div className="text-sm">Roll No: 414680</div>
                <div className="text-sm">Email: xxxxxxxxx0126@gmail.com</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
