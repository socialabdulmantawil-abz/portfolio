"use client";

import { useState } from "react";
import Link from "next/link";
import { Home, Menu } from "lucide-react";
import { motion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contactLink, navigationLinks } from "@/components/layout/navigation";

const menuVariants = {
  open: {
    transition: { staggerChildren: 0.045, delayChildren: 0.04 },
  },
  closed: {
    transition: { staggerChildren: 0.025, staggerDirection: -1 },
  },
};

const menuItemVariants = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: 6 },
};

interface MobileNavProps {
  className?: string;
}

export function MobileNav({ className }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <Sheet open={open} onOpenChange={(isOpen) => setOpen(isOpen)}>
        <motion.div whileTap={{ scale: 0.96 }}>
          <SheetTrigger
            aria-label="Open navigation menu"
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
              className: "min-h-11 min-w-11",
            })}
          >
            <Menu aria-hidden="true" />
          </SheetTrigger>
        </motion.div>
        <SheetContent side="right" className="gap-0 p-0">
          <SheetHeader className="border-b border-border">
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>
              Navigate to a portfolio section.
            </SheetDescription>
          </SheetHeader>
          <motion.nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 p-4"
            initial="closed"
            animate={open ? "open" : "closed"}
            variants={menuVariants}
          >
            <motion.div
              variants={menuItemVariants}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="#home"
                aria-current="page"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-md px-3 py-3 text-sm text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Home aria-hidden="true" className="size-4 shrink-0" />
                Home
              </Link>
            </motion.div>
            {navigationLinks.map((link) => (
              <motion.div
                key={link.href}
                variants={menuItemVariants}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center gap-3 rounded-md px-3 py-3 text-sm text-foreground transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <link.icon aria-hidden="true" className="size-4 shrink-0" />
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              variants={menuItemVariants}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href={contactLink.href}
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  className: "mt-2 min-h-11 w-full gap-2",
                })}
              >
                <contactLink.icon aria-hidden="true" className="size-4" />
                {contactLink.label}
              </Link>
            </motion.div>
          </motion.nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
