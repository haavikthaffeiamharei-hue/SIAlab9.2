"use client";

import { SignOutButton } from "@clerk/nextjs";

export default function SignOutAction() {
  return (
    <SignOutButton>
      <button className="inline-flex rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800">
        Logout
      </button>
    </SignOutButton>
  );
}
