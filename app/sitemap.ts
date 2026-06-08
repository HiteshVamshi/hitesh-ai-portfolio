import { MetadataRoute } from "next";
import { getAllDocuments } from "@/lib/content";

const baseUrl = "https://hiteshvamshi.ai";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/experience",
    "/case-studies",
    "/projects",
    "/skills",
    "/resume",
    "/contact"
  ];
  const caseRoutes = getAllDocuments("case-studies").map(
    (doc) => `/case-studies/${doc.slug}`
  );
  const projectRoutes = getAllDocuments("projects").map((doc) => `/projects/${doc.slug}`);

  return [...staticRoutes, ...caseRoutes, ...projectRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));
}
