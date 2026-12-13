"use client";

import type { ReactNode } from "react";

import {
  ThemeProvider,
  type ThemeProviderProps,
} from "./theme-provider";

export interface UIProviderProps {
  children: ReactNode;
  theme?: Omit<ThemeProviderProps, "children">;
}

export function UIProvider({
  children,
  theme,
}: UIProviderProps) {
  return (
    <ThemeProvider {...theme}>
      {children}
    </ThemeProvider>
  );
}
