import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <ShieldAlert className="h-6 w-6 text-primary" />
                        <span>SafetyIntel</span>
                    </Link>
                </div>

                <nav className="flex items-center gap-4">
                    <Link href="/search">
                        <Button variant="ghost" size="sm">
                            Search Vehicle
                        </Button>
                    </Link>
                    <Link href="/report">
                        <Button size="sm" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">
                            Report Incident
                        </Button>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
