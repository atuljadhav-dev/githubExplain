
export const dynamic = "force-static";

export function GET() {
    const content = `# GitHub Explain\n\n> GitHub Explain is an AI-powered tool that allows developers to explore and understand any GitHub repository. Browse folders, view source files, and ask questions about the codebase with the AI assistant.\n\n## What this website does\n\nGitHub Explain is a web-based developer tool for understanding public GitHub repositories. A visitor submits a GitHub repository URL and the application provides a repository explorer with AI-generated repository context and an interactive assistant.\n\n## Main capabilities\n\n- Summarizes a repository's purpose and high-level structure.\n- Displays repository files and folders in an interactive explorer.\n- Lets visitors open and read source files with syntax highlighting.\n- Provides an AI assistant for questions about the selected repository and its files.\n\n## How to use it\n\n1. Open the homepage.\n2. Enter a public GitHub repository URL, such as https://github.com/facebook/react.\n3. Select Analyze to open the repository explorer.\n4. Browse files or ask the assistant questions about the codebase.\n\n## Important URLs\n\n- Homepage: https://githubexplain.atuljadhav.dev/\n- Sitemap: https://githubexplain.atuljadhav.dev/sitemap.xml\n- Robots policy: https://githubexplain.atuljadhav.dev/robots.txt\n- Source code: https://github.com/atuljadhav-dev/githubExplain\n\n## Site owner\n\nGitHub Explain is developed by Atul Jadhav: https://atuljadhav.dev\n`;

    return new Response(content, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
