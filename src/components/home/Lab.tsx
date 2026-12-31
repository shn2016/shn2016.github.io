import Image from "next/image";
import Link from "next/link";

export function Lab() {
  return (
    <section id="lab" className="profile-section">
      <div className="profile-copy">
        <h2>Lab</h2>
        <p>
          I’m exploring ideas for small developer tools. How much of a tool
          do I need to build before I can tell whether I’d use it myself?
        </p>
        <p>
          I’ve been experimenting with{" "}
          <Link href="/blog/using-ai-to-shorten-product-feedback-loops">
            AI-assisted prototyping
          </Link>{" "}
          to try out different interfaces and compare how they handle the same task.
        </p>
      </div>
      <Image src="/workbench.webp" width={840} height={560} alt="" />
    </section>
  );
}
