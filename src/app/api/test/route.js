import dbConnect from "@/lib/dbConnet";
import { octokit } from "@/lib/githubConfig";
import { RepoModel } from "@/models/Repo";

export async function GET() {
    try {
        // const res = await octokit.rest.repos.getContent({
        //     owner: "atulj4723",
        //     repo: "Spotify",
        //     //path: "index.html",
        // });
        await dbConnect();
        const res = await RepoModel.find({});

        return Response.json(
            {
                success: true,
                data: res,
            },
            { status: 200 }
        );
    } catch (error) {
        return Response.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
