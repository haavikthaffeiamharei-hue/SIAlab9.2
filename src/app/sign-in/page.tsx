"use client";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-zinc-100 py-14 px-6">
      <div className="mx-auto w-full max-w-3xl rounded-[2rem] bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-zinc-950">Login to view the secure CV</h1>
        <p className="mt-3 text-zinc-600">Use your Clerk account to sign in and access the protected portfolio page.</p>
        <div className="mt-8">
          <SignIn path="/sign-in" routing="path" />
        </div>
      </div>
    </main>
  );
}
