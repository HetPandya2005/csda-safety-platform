import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, Lock, Activity, Search } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center space-y-10 py-24 px-4 text-center bg-gradient-to-b from-background to-muted/20">
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Smarter Travel with <span className="text-primary">Safety Intelligence</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
            Check vehicle safety scores instantly. Report incidents anonymously.
            Build a safer community for everyone.
          </p>
        </div>

        <div className="mx-auto w-full max-w-sm space-y-2">
          <form className="flex space-x-2" action="/search">
            <Input
              className="flex-1"
              placeholder="Enter Vehicle Number (e.g. MH01AB1234)"
              type="text"
              name="q"
            />
            <Button type="submit">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </form>
          <p className="text-xs text-muted-foreground">
            Try searching for a taxi or auto-rickshaw number.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-24 space-y-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-lg border bg-card text-card-foreground shadow-sm"> // Added card styling
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <Lock className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">Anonymous Reporting</h3>
            <p className="text-muted-foreground">
              Submit reports without revealing your identity. We use advanced fingerprinting to ensure authenticity while protecting privacy.
            </p>
          </div>
          <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <Activity className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">Real-time Scores</h3>
            <p className="text-muted-foreground">
              Safety scores are updated instantly based on community reports. know before you go.
            </p>
          </div>
          <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">Community Driven</h3>
            <p className="text-muted-foreground">
              Built by the community, for the community. Your contributions help make roads safer for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted/50">
        <div className="container flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
            Witnessed an incident?
          </h2>
          <p className="text-muted-foreground md:text-xl">
            Help others by reporting unsafe behavior, harassment, or traffic violations.
          </p>
          <Link href="/report">
            <Button size="lg" variant="destructive">
              Report Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
