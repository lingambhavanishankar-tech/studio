import { Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const socialLinks = [
    { name: "GitHub", href: "#", icon: Github },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Twitter", href: "#", icon: Twitter },
];

export default function Footer() {
    return (
        <footer className="border-t">
            <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} Shankar. All rights reserved.
                </p>
                <div className="flex gap-2">
                    {socialLinks.map((link) => (
                        <Link href={link.href} key={link.name} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="icon">
                                <link.icon className="h-5 w-5" />
                                <span className="sr-only">{link.name}</span>
                            </Button>
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
