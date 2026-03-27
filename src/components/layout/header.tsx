"use client";

/**
 * Header component
 * Simple top bar - page titles are rendered by individual pages
 * following the Page Layout Pattern in design-patterns.md
 */

export function Header() {
  return (
    <header className="h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10 flex items-center px-6">
      {/* Breadcrumb or page title injected by page */}
    </header>
  );
}
