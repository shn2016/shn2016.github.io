import Image from "next/image";
import Link from "next/link";

export function About() {
  return (
    <section id="about" className="profile-section">
      <div className="profile-copy">
        <h2>About me</h2>
        <p>
          Since moving to Melbourne in 2015, I’ve worked on e-commerce sites,
          internal platforms and the APIs that connect them.
        </p>
        <p id="focus">
          I specialise in{" "}
          <Link href="/blog/on-bff-boundaries-and-reliable-checkout-systems">
            checkout architecture
          </Link>
          , defining how the frontend and backend manage payment state and
          recover from failures.
        </p>
      </div>
      <Image src="/cafe.webp" width={960} height={640} alt="" />
    </section>
  );
}
