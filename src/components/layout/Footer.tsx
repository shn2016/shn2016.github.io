import { siteConfig } from "@/lib/metadata";
import { BackToTop } from "./BackToTop";
import { EmailLink } from "./EmailLink";

export function Footer() {
  return (
    <footer className="site-shell site-footer">
      <span>© {new Date().getFullYear()} {siteConfig.name}</span>
      <EmailLink showAddress />
      <BackToTop />
    </footer>
  );
}
