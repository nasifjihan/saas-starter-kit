import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  LayoutGrid,
  Settings,
  Sparkles,
} from "lucide-react";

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

export default function MarketingPage() {
  return (
    <div className="min-h-full bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-block size-2 rounded-full bg-primary" />
            SaaS Starter
            <Badge variant="secondary" className="ml-2">
              Marketing
            </Badge>
          </Link>

          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/">Home</Link>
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
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-32 -top-32 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute -right-32 -bottom-32 size-[28rem] rounded-full bg-ring/20 blur-3xl" />
          </div>

          <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Badge>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="size-3" />
                    Production-ready
                  </span>
                </Badge>
                <Badge variant="outline">App Router</Badge>
                <Badge variant="outline">Tailwind v4</Badge>
                <Badge variant="outline">Typed Routes</Badge>
              </div>

              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                A clean marketing site that converts — paired with a dashboard
                that scales.
              </h1>

              <p className="text-pretty text-base text-muted-foreground md:text-lg">
                Use this page as your public-facing website. Keep it lightweight,
                fast, and easy to edit. When users sign up, send them straight to
                the dashboard.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg">
                  <Link href="/dashboard">
                    Start Free <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/dashboard/billing">View Pricing</Link>
                </Button>
              </div>

              <div className="grid w-full grid-cols-1 gap-3 pt-6 sm:grid-cols-3">
                <div className="rounded-xl border bg-card px-4 py-3 text-left">
                  <div className="text-sm font-medium">Fast by default</div>
                  <div className="text-sm text-muted-foreground">
                    Turbopack dev + optimized builds
                  </div>
                </div>
                <div className="rounded-xl border bg-card px-4 py-3 text-left">
                  <div className="text-sm font-medium">Design system</div>
                  <div className="text-sm text-muted-foreground">
                    Buttons, cards, inputs, tokens
                  </div>
                </div>
                <div className="rounded-xl border bg-card px-4 py-3 text-left">
                  <div className="text-sm font-medium">SaaS pages</div>
                  <div className="text-sm text-muted-foreground">
                    Projects, billing, settings
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-muted/20">
          <div className="mx-auto w-full max-w-6xl px-6 py-14">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Build in public</CardTitle>
                  <CardDescription>Clear sections, easy edits.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Add testimonials, logos, FAQ, and SEO metadata without changing
                  your app structure.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Route-safe navigation</CardTitle>
                  <CardDescription>No broken links.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Typed routes catch invalid href values at build time — safer
                  refactors in large codebases.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upgrade path</CardTitle>
                  <CardDescription>From template to product.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Extend into auth, teams, and multi-tenant routing as your SaaS
                  grows.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-t">
          <div className="mx-auto w-full max-w-6xl px-6 py-14">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  What’s included
                </h2>
                <p className="text-muted-foreground">
                  A small set of pages that cover the usual SaaS flow.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm">
                  <Check className="size-4 text-primary" />
                  Projects dashboard
                </div>
                <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm">
                  <Check className="size-4 text-primary" />
                  Billing page
                </div>
                <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm">
                  <Check className="size-4 text-primary" />
                  Settings page
                </div>
                <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm">
                  <Check className="size-4 text-primary" />
                  UI primitives
                </div>
              </div>
            </div>

            <div className="grid gap-4 pt-10 md:grid-cols-3">
              <Card>
                <CardHeader className="border-b">
                  <CardTitle className="flex items-center gap-2">
                    <LayoutGrid className="size-4" />
                    Projects
                  </CardTitle>
                  <CardDescription>Track work across teams.</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  A simple list that you can replace with your data layer.
                </CardContent>
                <CardFooter className="justify-end">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/dashboard/projects">Open</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="border-b">
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="size-4" />
                    Billing
                  </CardTitle>
                  <CardDescription>Plans & upgrades.</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  Wire this to Stripe or your billing provider later.
                </CardContent>
                <CardFooter className="justify-end">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/dashboard/billing">Open</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="border-b">
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="size-4" />
                    Settings
                  </CardTitle>
                  <CardDescription>Profile & preferences.</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  Basic inputs to start; replace with your form system.
                </CardContent>
                <CardFooter className="justify-end">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/dashboard/settings">Open</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-t">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 md:grid-cols-2 md:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Join the newsletter
              </h2>
              <p className="text-muted-foreground">
                Optional: connect this to your email provider whenever you’re
                ready.
              </p>
            </div>

            <form className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input
                type="email"
                placeholder="you@company.com"
                aria-label="Email address"
              />
              <Button type="button">Subscribe</Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>Marketing page</div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-foreground">
              Home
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
