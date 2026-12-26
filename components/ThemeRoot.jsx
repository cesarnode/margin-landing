"use client";
import { useEffect } from "react";

// Puts the theme on <html> too, so the page background and the contact window (rendered outside the page) follow it.
export default function ThemeRoot({ theme }) {
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = theme;
    return () => { delete el.dataset.theme; };
  }, [theme]);
  return null;
}
