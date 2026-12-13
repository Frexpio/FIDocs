"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

const COMMAND = "java -javaagent:frex-injector.jar=https://auth.example/ -jar server.jar nogui";

export function InstallCommand() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(COMMAND);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
      <div></div>
  );
}