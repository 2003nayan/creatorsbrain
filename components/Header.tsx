"use client";

import Link from "next/link";
import { Clapperboard } from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#10121a]/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 sm:px-10">
        <Link href="/" className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc387]">
          <span className="grid size-8 place-items-center rounded-lg bg-[#ffc387] text-[#211915]">
            <Clapperboard aria-hidden="true" className="size-4" />
          </span>
          CreatorsBrain
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-5 sm:gap-7">
          <Link href="/#tools" className="hidden rounded-md text-sm font-medium text-[#c0c1cd] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc387] sm:inline">
            Creator tools
          </Link>
          <SignedIn>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="outline" className="h-10 cursor-pointer border-white/20 bg-transparent px-4 text-white hover:bg-white/10 hover:text-white">
                Sign in
              </Button>
            </SignInButton>
          </SignedOut>
        </nav>
      </div>
    </header>
  );
}
