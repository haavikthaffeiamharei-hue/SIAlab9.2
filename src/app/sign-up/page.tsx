"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-zinc-100 py-14 px-6">
      <div className="mx-auto w-full max-w-3xl rounded-[2rem] bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-zinc-950">Create a Clerk account</h1>
        <p className="mt-3 text-zinc-600">Register now to access the secure CV and manage your session.</p>
        <div className="mt-8">
          <SignUp path="/sign-up" routing="path" />
        </div>
      </div>
    </main>
  );
}
