import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GitBranch,
  ShieldCheck,
  SlidersHorizontal,
  Rocket,
} from "lucide-react";

const items = [
  {
    title: "Getting Started",
    description:
      "Download the agent, add the JVM argument and start a custom authenticated server.",
    href: "/docs/getting-started",
    icon: Rocket,
  },
  {
    title: "MultiAuth",
    description:
      "Combine Mojang and Yggdrasil providers in a deterministic, ordered fallback chain.",
    href: "/docs/multi-auth",
    icon: GitBranch,
  },
  {
    title: "Server Setup",
    description:
      "Configure vanilla, Paper, Spigot, proxies and secure chat correctly.",
    href: "/docs/minecraft-server",
    icon: ShieldCheck,
  },
  {
    title: "JVM Options",
    description:
      "Control namespaces, anti-features, profile keys, debugging and HTTP behavior.",
    href: "/docs/jvm-options",
    icon: SlidersHorizontal,
  },
  {
    title: "Troubleshooting",
    description:
      "Diagnose startup failures, provider redirects and authentication mismatches.",
    href: "/docs/troubleshooting",
    icon: BookOpen,
  },
];

export function FeatureGrid() {
  return (
    <section className="border-t border-fd-border">

      <div className="mx-auto max-w-7xl px-8 py-20">

        <div className="max-w-xl">

          <p className="text-sm text-fd-primary font-medium">
            Documentation
          </p>

          <h2 className="mt-3 text-4xl font-semibold tracking-tight">
            Continue Reading
          </h2>

          <p className="mt-4 text-fd-muted-foreground">
            Everything you need to install, configure and operate Frex Injector.
          </p>

        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="
                  group
                  rounded-2xl
                  border
                  border-fd-border
                  p-6
                  transition-colors
                  hover:bg-fd-accent
                "
              >
                <Icon
                  className="mb-6 size-6"
                  strokeWidth={1.8}
                />

                <h3 className="text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-fd-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-sm font-medium text-fd-primary">

                  Read more

                  <ArrowRight
                    className="
                      size-4
                      transition-transform
                      group-hover:translate-x-1
                    "
                  />

                </div>

              </Link>
            );
          })}

        </div>

      </div>

    </section>
  );
}