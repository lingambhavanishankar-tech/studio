"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Sparkles, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import AIEnhancer from "@/components/ai-enhancer";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary">
          <Code className="h-6 w-6" />
          <span className="text-lg">Shankar's Digital Canvas</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <Dialog open={isAiModalOpen} onOpenChange={setIsAiModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Sparkles className="mr-2 h-4 w-4" />
                AI Enhance
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
              <DialogHeader>
                <DialogTitle>AI-Powered Portfolio Enhancement</DialogTitle>
                <DialogDescription>
                  Paste your project descriptions or resume sections below to get AI-powered suggestions for improvement.
                </DialogDescription>
              </DialogHeader>
              <AIEnhancer />
            </DialogContent>
          </Dialog>
        </nav>

        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                  <Code className="h-6 w-6" />
                  <span className="text-lg">Shankar</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-lg font-medium transition-colors hover:text-primary"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <Dialog>
                  <DialogTrigger asChild>
                     <Button variant="outline" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                      <Sparkles className="mr-2 h-4 w-4" />
                      AI Enhance
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[625px]">
                     <DialogHeader>
                        <DialogTitle>AI-Powered Portfolio Enhancement</DialogTitle>
                        <DialogDescription>
                            Paste your project descriptions or resume sections below to get AI-powered suggestions for improvement.
                        </DialogDescription>
                    </DialogHeader>
                    <AIEnhancer />
                  </DialogContent>
                </Dialog>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
