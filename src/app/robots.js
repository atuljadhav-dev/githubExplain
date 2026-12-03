export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: "/api/",
        },
        sitemap: "https://githubexplain.atuljadhav.dev/sitemap.xml",
        host: "https://githubexplain.atuljadhav.dev",
    };
}
