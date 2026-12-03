export default async function sitemap() {
    const baseUrl = "https://githubexplain.atuljadhav.dev"; 
    const repositories = [
        { owner: "facebook", repo: "react" },
        { owner: "vercel", repo: "next.js" },
        { owner: "tensorflow", repo: "tensorflow" },
    ];

    const repositoryUrls = repositories.map(({ owner, repo }) => ({
        url: `${baseUrl}/${owner}/${repo}`,
        lastModified: new Date(),
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
        },
        ...repositoryUrls,
    ];
}