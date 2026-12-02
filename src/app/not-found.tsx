import Link from "next/link";
import { Home } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-12rem)] flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="flex flex-col items-center text-center max-w-md relative">
          <h1 className="text-[200px] font-semibold font-mono bg-linear-to-b from-primary/30 to-secondary/10 text-transparent bg-clip-text absolute -top-40 left-1/2 -translate-x-1/2 mask-[linear-gradient(to_bottom,black,black_20%,transparent_80%)] tracking-tighter uppercase [-webkit-text-stroke:3px_hsl(var(--primary)/0.6)]">
            404
          </h1>
          <h2 className="text-3xl tracking-tight font-semibold text-foreground mb-8">
            {DATA.labels.notFound}
          </h2>
          <Button asChild variant="outline" className="gap-2 cursor-pointer">
            <Link href="/">
              <Home className="h-4 w-4" />
              {DATA.labels.goHome}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
