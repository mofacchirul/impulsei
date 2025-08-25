'use client';
import logo from "../../app/assest/impulseaia.png"
import { MenuIcon, Zap, Moon, Sun } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "./modeToggle";
import Image from "next/image";

const Navbar = () => {
  

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/team", label: "Team" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
     <Image src={logo} alt="My Logo" className="w-full filter 
          brightness-[1.4] contrast-[1.4] 
          dark:brightness-[1.7] dark:contrast-[1.3] 
          drop-shadow-[0_0_2px_rgba(255,255,255,1)] 
          dark:drop-shadow-[0_0_2px_rgba(255,255,255,1)] 
          drop-shadow-[0_0_4px_rgba(255,255,255,0.8)] 
          dark:drop-shadow-[0_0_4px_rgba(255,255,255,0.9)] 
          drop-shadow-[0_0_7px_rgb(114,194,252)] 
          dark:drop-shadow-[0_0_10px_rgb(114,194,252)] 
          drop-shadow-[0_0_15px_rgba(138,92,246,0.842)] 
          dark:drop-shadow-[0_0_15px_rgba(138,92,246,0.6)] 
          saturate-150 dark:saturate-200
          lg:max-w-[200px] max-w-32" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-purple-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
           
            className="text-white"
          >
            <ModeToggle />
            {/* {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />} */}
          </Button>

          {/* Desktop Only Login / Get Started */}
          <Button
            variant="outline"
            className="hidden md:flex border-purple-700 bg-white text-black hover:bg-purple-800 hover:text-white"
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Log In
          </Button>

          <Button
            className="hidden md:flex bg-purple-600 hover:bg-purple-700"
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get Started
          </Button>

          {/* Mobile Dropdown */}
          <div className="md:hidden bg-black">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  <MenuIcon className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-white dark:bg-zinc-900 w-48 mt-2">
                {navLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} className="w-full text-sm font-medium">
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
