
import type { MetadataRoute } from "next";
import { projects, getProjectSlug } from "@/data/projects";

const baseUrl = "https://destines-designs.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
    const projectPages = projects.map((project) => ({
        url: `${baseUrl}/work/${getProjectSlug(project.name)}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    return [
        {
            url: baseUrl,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/work`,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        ...projectPages,
    ];
}
