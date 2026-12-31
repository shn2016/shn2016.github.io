import type { Metadata } from "next";

export const siteConfig = {
  name: "Kai Gao",
  title: "Kai Gao | Software Engineer in Melbourne",
  url: "https://kaig.dev",
  description:
    "Kai Gao is a software engineer in Melbourne, Australia. He writes about web development, payments and his experiments with AI.",
  email: "kaigao.dev@gmail.com",
  github: "https://github.com/shn2016",
  linkedin: "https://www.linkedin.com/in/kaig-dev/"
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function createMetadata({
  title,
  description,
  path = "/"
}: {
  title?: string;
  description?: string;
  path?: string;
} = {}): Metadata {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const resolvedDescription = description ?? siteConfig.description;
  const url = absoluteUrl(path);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      type: "website",
      url,
      siteName: siteConfig.name
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription
    }
  };
}
