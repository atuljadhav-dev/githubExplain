export async function generateMetadata({ params }) {
    // `await` works with both promise-based and plain params objects.
    const { owner: rawOwner, repo: rawRepo } = await params;
    const owner = String(rawOwner || "").toLowerCase();
    const repo = String(rawRepo || "")
        .replace(/\.git$/i, "")
        .toLowerCase();

    if (!owner || !repo) return {};

    const repositoryName = `${owner}/${repo}`;
    const title = `Explore ${repositoryName}`;
    const description = `Explore the ${repositoryName} GitHub repository with GitHub Explain. Browse its folders and source files, understand its structure, and ask the AI assistant questions about the codebase.`;
    const canonicalPath = `/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
    const canonicalUrl = `https://githubexplain.atuljadhav.dev${canonicalPath}`;

    return {
        title,
        description,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            type: "website",
            url: canonicalUrl,
            siteName: "GitHub Explain",
            title: `${repositoryName} | GitHub Explain`,
            description,
            images: [
                {
                    url: "https://githubexplain.atuljadhav.dev/banner.png",
                    alt: `${repositoryName} repository explorer on GitHub Explain`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: `${repositoryName} | GitHub Explain`,
            description,
            images: ["https://githubexplain.atuljadhav.dev/banner.png"],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
    };
}

export default function RepositoryLayout({ children }) {
    return children;
}
