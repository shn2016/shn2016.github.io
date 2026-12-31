import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="reading-column py-section-y">
      <p className="mb-5 font-semibold text-accent">404</p>
      <h1>Page not found</h1>
      <p className="mt-5 text-lg text-muted">
        This link may be out of date. You can find all my published posts under Writing.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link className="text-link reading-link" href="/">Go home</Link>
        <Link className="text-link" href="/blog">
          Writing <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
