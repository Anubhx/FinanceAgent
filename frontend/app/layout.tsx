import { ClerkProvider, SignInButton, Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import "./globals.css";
import { JetBrains_Mono, Plus_Jakarta_Sans, Public_Sans } from "next/font/google";

const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata = {
  title: "Kuber AI | Your Personal Finance AI",
  description: "AI-powered agent for bank statement analysis and financial advice.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${publicSans.variable} ${display.variable} ${code.variable} font-sans min-h-screen antialiased`}>
          <header className="sticky top-0 z-20 border-b border-rule bg-sheet">
            <div className="max-w-5xl mx-auto px-5 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight whitespace-nowrap">
                <img src="/logo.svg" alt="" width={28} height={28} />
                Kuber <span className="text-accent">AI</span>
              </Link>
              <nav aria-label="Sections" className="landing-links text-sm text-muted">
                <a href="/#how" className="hover:text-ink whitespace-nowrap">How it works</a>
                <a href="/#ask" className="hover:text-ink whitespace-nowrap">Ask</a>
                <a href="/#data" className="hover:text-ink whitespace-nowrap">Your data</a>
                <a href="/#save" className="hover:text-ink whitespace-nowrap">Savings</a>
              </nav>
              <nav className="flex items-center gap-5 text-sm">
                <Show when="signed-in">
                  <Link href="/dashboard" className="text-muted hover:text-ink whitespace-nowrap">Dashboard</Link>
                  <Link href="/chat" className="text-muted hover:text-ink whitespace-nowrap">Chat</Link>
                  <Link href="/upload" className="text-muted hover:text-ink whitespace-nowrap">Upload</Link>
                  <UserButton />
                </Show>
                <Show when="signed-out">
                  <SignInButton mode="modal">
                    <button className="h-8 px-3 rounded-md border border-rule font-semibold hover:bg-accent-soft whitespace-nowrap cursor-pointer">
                      Sign in
                    </button>
                  </SignInButton>
                </Show>
              </nav>
            </div>
          </header>
          <main>{children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}
