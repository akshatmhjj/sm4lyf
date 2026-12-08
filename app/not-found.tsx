import type { Metadata } from "next";
import { NotFoundView } from "@/components/ui/NotFoundView";
import { SiteNav } from "@/components/ui/SiteNav";

export const metadata: Metadata = { title: "Page not found" };

/** An address that matches nothing at all: the 404 with the site's own nav. */
export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <NotFoundView />
      </main>
    </>
  );
}
