import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { Location } from "./Location";

export function Hero() {
  return (
    <section className="intro">
      <div>
        <Location />
        <h1>
          Hi, I’m{" "}
          <span className="signed-name">
            Kai Gao
            <svg viewBox="0 0 280 19" aria-hidden="true">
              <path d="M2 15C51 1 193 -4 268 8Q288 12 275 14C197 7 92 7 8 18Q-2 19 2 15Z" />
            </svg>
          </span>.
        </h1>
        <p className="intro-copy">
          I’m a software engineer working on checkout and payments. I write about
          building web apps and experimenting with AI.
        </p>
        <div className="intro-links">
          <a className="text-link reading-link" href="#writing">
            <span className="hidden sm:inline">Read my writing</span>
            <span className="sm:hidden">Read posts</span>
            <ArrowDown size={16} aria-hidden />
          </a>
          <a className="text-link" href={siteConfig.github} rel="noreferrer" target="_blank">
            GitHub <ArrowUpRight size={16} aria-hidden />
          </a>
          <a className="text-link" href={siteConfig.linkedin} rel="noreferrer" target="_blank">
            LinkedIn <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
      <Image
        className="tram"
        src="/melbourne.webp"
        width={1536}
        height={1024}
        alt="An orange tram passing Flinders Street Station in Melbourne"
        preload
      />
    </section>
  );
}
