import { getAllBlogPosts } from "app/db/blog";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://sefaoruc.com";

  const allBlogPosts = await getAllBlogPosts();
  const blogs = allBlogPosts.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: blog.metadata.modifiedAt || blog.metadata.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/events", priority: 0.85, changeFrequency: "weekly" as const },
    {
      path: "/events/side-project-after-hours",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/coworking-session-vol-5",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/coworking-session-vol-4",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/touch-grass-club-001-hampstead-heath",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/coworking-session-vol-3",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/coworking-session-vol-2",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/coworking-session-vol-1",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/londonmaxxing-meetup-001",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/londonmaxxing-meetup-002",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/events/londonmaxxing-003-maxxing-london-hackathon",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    { path: "/tech-gear", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/resources", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/side-projects", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/side-projects/green-head-music-player",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/side-projects/company-radar",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/side-projects/esp32-codex-agent-device",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/side-projects/the-morning-post",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/side-projects/data-center-atlas",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/side-projects/earsight",
      priority: 0.75,
      changeFrequency: "monthly" as const,
    },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  return [...routes, ...blogs];
}
