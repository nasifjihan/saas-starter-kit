import Link from "next/link";
import { ArrowRight, Check, CreditCard, LayoutGrid, Settings } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-full bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-block size-2 rounded-full bg-primary" />
            SaaS Starter
            <Badge variant="secondary" className="ml-2">
              Next.js 16
            </Badge>
          </Link>

          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/marketing">Marketing</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/dashboard">
                Get Started <ArrowRight />
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-32 -top-32 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute -right-32 -bottom-32 size-[28rem] rounded-full bg-ring/20 blur-3xl" />
          </div>

          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <div className="flex flex-col justify-center gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>App Router</Badge>
                <Badge variant="outline">Tailwind v4</Badge>
                <Badge variant="outline">Typed Routes</Badge>
              </div>

              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Ship a modern SaaS faster with a clean dashboard and a polished
                landing page.
              </h1>

              <p className="max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
                A minimal, production-ready template designed for 2026 Next.js
                projects: App Router, typed routes, strict TypeScript, and a
                scalable UI kit.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg">
                  <Link href="/dashboard">
                    Open Dashboard <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/marketing">View Marketing Page</Link>
                </Button>
              </div>

              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Lint, build, and typecheck are clean by default
                </div>
                <div className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Dashboard routes are fully typed
                </div>
                <div className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  Modern component primitives (shadcn-style)
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-full rounded-2xl border bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3 border-b pb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-red-500/70" />
                    <span className="size-2 rounded-full bg-yellow-500/70" />
                    <span className="size-2 rounded-full bg-green-500/70" />
                  </div>
                  <Badge variant="secondary">Dashboard Preview</Badge>
                </div>

                <div className="grid gap-3 pt-4 sm:grid-cols-2">
                  <Card size="sm" className="shadow-none ring-0">
                    <CardHeader className="gap-1">
                      <CardTitle className="flex items-center gap-2">
                        <LayoutGrid className="size-4" />
                        Projects
                      </CardTitle>
                      <CardDescription>Manage customer workspaces</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Track status, collaborate, and ship faster.
                    </CardContent>
                    <CardFooter className="justify-end">
                      <Button asChild size="sm" variant="outline">
                        <Link href="/dashboard/projects">Open</Link>
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card size="sm" className="shadow-none ring-0">
                    <CardHeader className="gap-1">
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="size-4" />
                        Billing
                      </CardTitle>
                      <CardDescription>Plans and subscriptions</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Upgrade tiers and manage invoices.
                    </CardContent>
                    <CardFooter className="justify-end">
                      <Button asChild size="sm" variant="outline">
                        <Link href="/dashboard/billing">Open</Link>
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card size="sm" className="shadow-none ring-0 sm:col-span-2">
                    <CardHeader className="gap-1">
                      <CardTitle className="flex items-center gap-2">
                        <Settings className="size-4" />
                        Settings
                      </CardTitle>
                      <CardDescription>Profile and preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-2 sm:grid-cols-2">
                      <Input placeholder="Workspace name" aria-label="Workspace name" />
                      <Input placeholder="Email" aria-label="Email" />
                    </CardContent>
                    <CardFooter className="justify-end">
                      <Button asChild size="sm">
                        <Link href="/dashboard/settings">
                          Save <ArrowRight />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/20">
          <div className="mx-auto w-full max-w-6xl px-6 py-14">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Modern Defaults</CardTitle>
                  <CardDescription>Strict, typed, and predictable.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Typed routes and a dedicated typecheck script keep navigation
                  and refactors safe.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fast UI Iteration</CardTitle>
                  <CardDescription>Composable primitives.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Buttons, cards, inputs, and layout building blocks that match
                  Tailwind v4 tokens.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ready for SaaS</CardTitle>
                  <CardDescription>Dashboard + billing layout.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Start with pages for projects, billing, and settings — extend
                  into auth, teams, and multi-tenant routing.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-t">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 md:grid-cols-2 md:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Get updates when new features land
              </h2>
              <p className="text-muted-foreground">
                Optional: keep this or connect it to your email provider later.
              </p>
            </div>

            <form className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                type="email"
                placeholder="you@company.com"
                aria-label="Email address"
              />
              <Button type="button">Notify me</Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} SaaS Starter</div>
          <div className="flex items-center gap-4">
            <Link href="/marketing" className="hover:text-foreground">
              Marketing
            </Link>
            <Link href="/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
