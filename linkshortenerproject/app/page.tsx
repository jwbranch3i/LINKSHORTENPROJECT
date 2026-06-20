import { SignInButton, SignUpButton } from "@clerk/nextjs"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
            Link Shortener
          </h1>

          <div className="flex items-center gap-3">
            <SignInButton mode="modal">
              <Button>
                Sign in
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button variant="outline">
                Sign up
              </Button>
            </SignUpButton>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-32">
        <div className="text-center">
          <h2 className="text-5xl font-bold tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl">
            Shorten Links.
            <br />
            <span className="bg-gradient-to-r from-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Amplify Results.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Transform long, unwieldy URLs into short, memorable links. Track performance, 
            customize your brand, and share with confidence.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <SignUpButton mode="modal">
              <Button size="lg" className="text-base">
                Get Started Free
              </Button>
            </SignUpButton>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-zinc-800 bg-zinc-900/50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h3 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Powerful Features
            </h3>
            <p className="mt-4 text-lg text-zinc-400">
              Everything you need to manage and optimize your links
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                <svg className="h-6 w-6 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Lightning Fast</h4>
              <p className="mt-2 text-zinc-400">
                Instant redirects with minimal latency. Your users won't even notice the hop.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                <svg className="h-6 w-6 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Detailed Analytics</h4>
              <p className="mt-2 text-zinc-400">
                Track clicks, locations, devices, and more. Know exactly how your links perform.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                <svg className="h-6 w-6 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Custom Links</h4>
              <p className="mt-2 text-zinc-400">
                Create branded, memorable short links that reflect your identity.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                <svg className="h-6 w-6 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Secure & Reliable</h4>
              <p className="mt-2 text-zinc-400">
                Enterprise-grade security with 99.9% uptime. Your links are always accessible.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                <svg className="h-6 w-6 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">QR Codes</h4>
              <p className="mt-2 text-zinc-400">
                Generate QR codes for every link. Perfect for print materials and offline marketing.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-700">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-800">
                <svg className="h-6 w-6 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Link Management</h4>
              <p className="mt-2 text-zinc-400">
                Organize, edit, and manage all your links from one intuitive dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-zinc-800 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h3 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              How It Works
            </h3>
            <p className="mt-4 text-lg text-zinc-400">
              Create short links in seconds
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 text-2xl font-bold text-zinc-100">
                1
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Paste Your Link</h4>
              <p className="mt-2 text-zinc-400">
                Enter your long URL into the shortener
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 text-2xl font-bold text-zinc-100">
                2
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Customize</h4>
              <p className="mt-2 text-zinc-400">
                Add a custom alias or use auto-generated
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 text-2xl font-bold text-zinc-100">
                3
              </div>
              <h4 className="mt-4 text-lg font-semibold text-zinc-100">Share & Track</h4>
              <p className="mt-2 text-zinc-400">
                Share your link and monitor its performance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-zinc-800 bg-zinc-900/50 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h3 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Ready to Get Started?
          </h3>
          <p className="mt-4 text-lg text-zinc-400">
            Join thousands of users who trust us with their links. Free to start, no credit card required.
          </p>
          <div className="mt-8">
            <SignUpButton mode="modal">
              <Button size="lg" className="text-base">
                Create Your First Link
              </Button>
            </SignUpButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-sm text-zinc-500">
            © 2026 Link Shortener. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
