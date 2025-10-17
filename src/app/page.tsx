import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Skills from '@/components/sections/skills';
import Projects from '@/components/sections/projects';
import Contact from '@/components/sections/contact';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32 space-y-12 md:space-y-24">
          <About />
          <Separator className="bg-border/50" />
          <Skills />
          <Separator className="bg-border/50" />
          <Projects />
          <Separator className="bg-border/50" />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
