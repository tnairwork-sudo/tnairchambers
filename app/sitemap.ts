import type { MetadataRoute } from "next";
import { getGuides, guidesIndexUrl, guidesPublishedOn, guideUrl } from "@/lib/guides";
import { getAllOpportunityAtlasArticles, siteUrl } from "@/lib/opportunity-atlas";
import { formationPublished, handbookPdfs } from "@/lib/formation-seo";
import {
  getLatestPracticeMemorandum,
  listPracticeMemoranda,
  memorandumCanonicalPath,
  practiceMemorandumPath,
} from "@/lib/practice-memorandum";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/energy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/entering-india`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/ngos`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/employers`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/scomet`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/space-aerospace-defence`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/cross-border-structuring`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/delaware-company-formation`,
      lastModified: formationPublished,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/luxembourg-company-formation`,
      lastModified: formationPublished,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...handbookPdfs.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: formationPublished,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    {
      url: `${siteUrl}/reels`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/opportunity-atlas`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/off-the-brief`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = getAllOpportunityAtlasArticles().map(
    (article) => ({
      url: `${siteUrl}/opportunity-atlas/${article.slug}`,
      ...(article.publishedAt
        ? { lastModified: new Date(article.publishedAt) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  const guideRoutes: MetadataRoute.Sitemap = [
    {
      url: guidesIndexUrl,
      lastModified: new Date(guidesPublishedOn),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...getGuides().map((guide) => ({
      url: guideUrl(guide.slug),
      lastModified: new Date(guidesPublishedOn),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const practiceEditions = listPracticeMemoranda();
  const latestPracticeEdition = getLatestPracticeMemorandum();
  const practiceRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}${practiceMemorandumPath}`,
      lastModified: new Date(latestPracticeEdition.publishedOn),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...practiceEditions
      .filter((edition) => edition.slug !== latestPracticeEdition.slug)
      .map((edition) => ({
        url: `${siteUrl}${memorandumCanonicalPath(edition)}`,
        lastModified: new Date(edition.publishedOn),
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
  ];

  return [...staticRoutes, ...articleRoutes, ...guideRoutes, ...practiceRoutes];
}
