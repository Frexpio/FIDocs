import Link from "next/link";
import { ArrowRightIcon, BookIcon, CodeXmlIcon, ShieldCheckIcon, TerminalIcon } from "lucide-react";

import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { cn } from "@/lib/cn";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_75%_30%,var(--color-fd-primary)/18%,transparent_34%),radial-gradient(circle_at_15%_90%,var(--color-fd-primary)/10%,transparent_28%)]" />
      <div className="relative mx-auto grid min-h-[calc(100svh-57px)] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-10">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-background/80 px-3 py-1.5 text-sm text-fd-muted-foreground shadow-sm backdrop-blur">
            <ShieldCheckIcon className="size-4 text-fd-primary" />
            Actively maintained authlib-injector fork
          </div>
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[72px]">
            Custom authentication for{" "}
            <span className="bg-gradient-to-r from-fd-primary to-fd-primary/60 bg-clip-text text-transparent">Minecraft.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-fd-muted-foreground">
            Frex Injector connects your server to Yggdrasil services, with ordered provider fallback and the full Authlib Injector ecosystem.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/docs"
              className={cn(
                buttonVariants({ variant: "primary" }),
                "h-11 gap-2 rounded-xl px-5",
              )}
            >
              <BookIcon className="size-4" />
              Getting Started
            </Link>
            <Link
              href="https://github.com/Frexpio/frex-injector"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "h-11 gap-2 rounded-xl px-5",
              )}
            >
              <CodeXmlIcon className="size-4" />
              View Source
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-fd-primary/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-fd-border bg-fd-card shadow-2xl shadow-fd-primary/10">
            <div className="flex items-center gap-2 border-b border-fd-border px-4 py-3">
              <span className="size-2.5 rounded-full bg-red-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
              <div className="ml-auto flex items-center gap-1.5 text-xs text-fd-muted-foreground">
                <TerminalIcon className="size-3.5" />
                server.properties
              </div>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7 sm:p-7"><code><span className="text-fd-muted-foreground"># Enable custom authentication</span>{"\n"}<span className="text-fd-primary">online-mode</span>=true{"\n"}<span className="text-fd-primary">enforce-secure-profile</span>=true{"\n\n"}<span className="text-fd-muted-foreground"># Start the agent before the server jar</span>{"\n"}java -javaagent:frex-injector.jar=https://auth.example/ -jar server.jar nogui</code></pre>
          </div>
          <Link href="/docs/getting-started" className="absolute -bottom-5 right-5 flex items-center gap-2 rounded-xl border border-fd-border bg-fd-background px-4 py-3 text-sm font-medium shadow-lg">
            Deploy in minutes
            <ArrowRightIcon className="size-4 text-fd-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
}
