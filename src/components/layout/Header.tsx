import Image from "next/image";
import Link from "next/link";
import { EmailLink } from "./EmailLink";
import mark from "@/app/icon.svg";

export function Header() {
  return (
    <header className="site-shell masthead">
      <Link className="wordmark" href="/" aria-label="Kai Gao home">
        <Image src={mark} alt="" width={33} height={33} />
        kaig.dev
      </Link>
      <nav aria-label="Primary">
        <Link href="/blog">Writing</Link>
        <Link href="/#about">About</Link>
        <Link href="/#lab">Lab</Link>
        <EmailLink />
      </nav>
    </header>
  );
}
