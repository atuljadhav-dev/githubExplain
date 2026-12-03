import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "highlight.js/styles/github-dark.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    metadataBase: new URL("https://githubexplain.atuljadhav.dev"),
    applicationName: "GitHub Explain",
    title: {
        default: "GitHub Explain — AI-Powered GitHub Repository Explorer",
        template: "%s | GitHub Explain",
    },
    description: "GitHub Explain is an AI-powered tool that allows developers to explore and understand any GitHub repository. Browse folders, view source files, and ask questions about the codebase with the AI assistant.",
    keywords: [
        "GitHub repository analyzer",
        "AI code explanation",
        "GitHub code explorer",
        "repository structure viewer",
        "source code analysis",
        "codebase understanding",
        "developer productivity",
        "AI developer tools",
    ],
    alternates: {
        canonical: "/",
    },
    authors: [{ name: "Atul Jadhav", url: "https://atuljadhav.dev" }],
    creator: "Atul Jadhav",
    publisher: "Atul Jadhav",
    category: "technology",
    referrer: "origin-when-cross-origin",
    icons: {
        icon: [{ url: "https://githubexplain.atuljadhav.dev/logo.png", type: "image/x-icon" }],
        shortcut: ["https://githubexplain.atuljadhav.dev/logo.png"],
        apple: [{ url: "https://githubexplain.atuljadhav.dev/logo.png", type: "image/png" }],
    },
    openGraph: {
        type: "website",
        url: "https://githubexplain.atuljadhav.dev",
        siteName: "GitHub Explain",
        title: "GitHub Explain — Understand Any GitHub Repository",
        description: "GitHub Explain is an AI-powered tool that allows developers to explore and understand any GitHub repository. Browse folders, view source files, and ask questions about the codebase with the AI assistant.",
        locale: "en_US",
        images: [
            {
                url:"https://githubexplain.atuljadhav.dev/banner.png",
                alt: "GitHub Explain — AI-powered GitHub repository explorer",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "GitHub Explain — Understand Any GitHub Repository",
        description: "GitHub Explain is an AI-powered tool that allows developers to explore and understand any GitHub repository. Browse folders, view source files, and ask questions about the codebase with the AI assistant.",
        images: ["https://githubexplain.atuljadhav.dev/banner.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `https://githubexplain.atuljadhav.dev/#website`,
            url: "https://githubexplain.atuljadhav.dev",
            name: "GitHub Explain",
            description: "GitHub Explain is an AI-powered tool that allows developers to explore and understand any GitHub repository. Browse folders, view source files, and ask questions about the codebase with the AI assistant.",
            inLanguage: "en",
            publisher: { "@id": `https://githubexplain.atuljadhav.dev/#developer` },
        },
        {
            "@type": "SoftwareApplication",
            "@id": `https://githubexplain.atuljadhav.dev/#application`,
            name: "GitHub Explain",
            url: "https://githubexplain.atuljadhav.dev",
            description: "GitHub Explain is an AI-powered tool that allows developers to explore and understand any GitHub repository. Browse folders, view source files, and ask questions about the codebase with the AI assistant.",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            isAccessibleForFree: true,
            image: "https://githubexplain.atuljadhav.dev/banner.png",
            screenshot: "https://githubexplain.atuljadhav.dev/banner.png",
            featureList: [
                "AI-powered GitHub repository summaries",
                "Interactive source-code and file explorer",
                "Repository structure and dependency insights",
                "AI assistant for questions about repository code",
            ],
            offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
            },
            creator: { "@id": `https://githubexplain.atuljadhav.dev/#developer` },
        },
        {
            "@type": "Person",
            "@id": `https://githubexplain.atuljadhav.dev/#developer`,
            name: "Atul Jadhav",
            url: "https://atuljadhav.dev",
            sameAs: [
                "https://github.com/atuljadhav-dev",
                "https://www.linkedin.com/in/atuljadhav-dev",
            ],
        },
    ],
};

export default function RootLayout({ children }) {
    // Escape '<' so serialized JSON-LD cannot accidentally terminate its script tag.
    const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable}`}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
                />
                {children}
            </body>
        </html>
    );
}
