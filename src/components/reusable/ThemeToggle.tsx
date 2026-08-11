"use client";

import { Switch } from "@/components/ui/switch";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";

const ThemeToggle: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const Icon = isDark ? Moon : Sun;

  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Switch
        checked={isDark}
        disabled={!mounted}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        className={!mounted ? "opacity-0" : undefined}
      />
      <Icon className="size-4 shrink-0" aria-hidden="true" />
    </div>
  );
};

export default ThemeToggle;
