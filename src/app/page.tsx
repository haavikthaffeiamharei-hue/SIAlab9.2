"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import SignOutAction from "@/components/SignOutAction";

export default function Home() {
  const { isSignedIn, user } = useUser();
  const email =
    user?.primaryEmailAddress?.emailAddress ||
    user?.emailAddresses?.[0]?.emailAddress ||
    "No email available";

  return (
    <main className="min-h-screen bg-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-10 rounded-[2rem] bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
                Secure CV
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950">
                Auth-Protected Curriculum Vitae
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">
                This web CV uses Clerk authentication to protect the portfolio and resume content. Sign up or log in to view the authenticated page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/sign-in"
                className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Login
              </Link>
              <Link
                href="/sign-up"
                className="rounded-full border border-zinc-950 bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
              >
                Sign up
              </Link>
            </div>
          </div>
        </header>

        {user ? (
          <section className="space-y-10">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
                    Welcome back,
                    <span className="ml-2 text-zinc-950">{user.firstName ?? "Member"}</span>
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold text-zinc-950">
                    Full-stack Web Developer & Product Engineer
                  </h2>
                  <p className="mt-4 text-zinc-600">
                    I build secure developer experiences with Next.js, Clerk, TypeScript, and Tailwind CSS. This CV demonstrates authentication, routing, and protected content.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-700">
                  <p className="font-semibold uppercase tracking-[0.28em] text-zinc-500">Session status</p>
                  <p className="mt-4 text-lg font-semibold text-zinc-950">Authenticated</p>
                  <p className="mt-2">{email}</p>
                  <div className="mt-6">
                    <SignOutAction />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <article className="rounded-[2rem] bg-white p-8 shadow-sm">
                <section className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-zinc-950">Professional Experience</h3>
                    <p className="mt-3 text-zinc-600">Proven experience delivering secure production web apps and microservices for modern SaaS teams.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-3xl bg-zinc-50 p-6">
                      <p className="text-sm font-semibold text-indigo-600">Senior Engineer</p>
                      <p className="mt-1 text-sm text-zinc-500">NextWave Labs · Remote</p>
                      <p className="mt-3 text-zinc-700">Built authentication, routing, and user dashboards for a high-growth product using Next.js, Clerk, and Tailwind.</p>
                    </div>
                    <div className="rounded-3xl bg-zinc-50 p-6">
                      <p className="text-sm font-semibold text-indigo-600">Frontend Developer</p>
                      <p className="mt-1 text-sm text-zinc-500">PixelCraft Studio · Hybrid</p>
                      <p className="mt-3 text-zinc-700">Created accessible landing pages and portfolio sites, optimizing load performance and responsive design.</p>
                    </div>
                  </div>
                </section>

                <section className="mt-10 space-y-6">
                  <h3 className="text-2xl font-semibold text-zinc-950">Education</h3>
                  <div className="rounded-3xl bg-zinc-50 p-6">
                    <p className="font-semibold text-zinc-950">B.S. in Computer Science</p>
                    <p className="mt-1 text-sm text-zinc-500">Modern University · 2020</p>
                    <p className="mt-3 text-zinc-700">Focused on web development, UX engineering, and cloud architecture.</p>
                  </div>
                </section>
              </article>

              <aside className="space-y-8">
                <div className="rounded-[2rem] bg-white p-8 shadow-sm">
                  <h3 className="text-2xl font-semibold text-zinc-950">Skills</h3>
                  <ul className="mt-6 space-y-3 text-zinc-700">
                    <li>Next.js · React · TypeScript</li>
                    <li>Clerk Authentication · OAuth · Sessions</li>
                    <li>Tailwind CSS · Responsive UI</li>
                    <li>HTML5 · CSS3 · Accessibility</li>
                    <li>Git · CI/CD · Deployment</li>
                  </ul>
                </div>
                <div className="rounded-[2rem] bg-white p-8 shadow-sm">
                  <h3 className="text-2xl font-semibold text-zinc-950">Contact</h3>
                  <div className="mt-6 space-y-3 text-zinc-700">
                    <p>Phone: +1 (555) 123-4567</p>
                    <p>Email: hello@example.com</p>
                    <p>Location: Metro City, USA</p>
                  </div>
                </div>
              </aside>
            </div>
          </section>
        ) : (
          <section className="rounded-[2rem] bg-white p-10 shadow-sm">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-zinc-950">Protected Curriculum Vitae</h2>
              <p className="mt-4 text-zinc-600">
                The CV content is secured using Clerk authentication. Please sign in or sign up to gain access.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/sign-in"
                  className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-full border border-zinc-950 bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
