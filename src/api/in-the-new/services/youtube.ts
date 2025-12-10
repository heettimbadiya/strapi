import axios from "axios";

interface YouTubeSnippet {
    title: string;
    description: string;
    channelTitle: string;
    thumbnails: {
        high?: { url: string };
        medium?: { url: string };
        default?: { url: string };
    };
    publishedAt: string;
}

export const getVideoData = async (videoUrl: string) => {
    try {
        const videoId = extractYouTubeId(videoUrl);
        if (!videoId) return null;

        const apiKey = process.env.YOUTUBE_API_KEY;

        if (apiKey) {
            try {
                const response = await axios.get("https://www.googleapis.com/youtube/v3/videos", {
                    params: {
                        id: videoId,
                        key: apiKey,
                        part: "snippet",
                    },
                });
                const item = response.data.items?.[0];
                if (item && item.snippet) {
                    const snippet: YouTubeSnippet = item.snippet;
                    return {
                        title: snippet.title,
                        description:snippet.description,
                        channelTitle:snippet.channelTitle,
                        thumbnail:
                            snippet.thumbnails?.high?.url ||
                            snippet.thumbnails?.medium?.url ||
                            snippet.thumbnails?.default?.url ||
                            null,
                        publishedAt: snippet.publishedAt || null,
                    };
                }
            } catch (apiErr: any) {
                console.error("YouTube Data API error:", apiErr?.message || apiErr);
            }
        }

        try {
            const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
                `https://www.youtube.com/watch?v=${videoId}`
            )}&format=json`;

            const oembedResp = await axios.get(oembedUrl);
            const data = oembedResp.data;
            return {
                title: data.title || null,
                description: null,
                thumbnail: data.thumbnail_url || null,
                channelTitle: data.channelTitle || null,
                publishedAt: data.publishedAt || null,
            };
        } catch (oembedErr: any) {
            console.error("YouTube oEmbed error:", oembedErr?.message || oembedErr);
        }

        return null;
    } catch (error: any) {
        console.error("getVideoData failed:", error?.message || error);
        return null;
    }
};

const extractYouTubeId = (url: string): string | null => {
    if (!url || typeof url !== "string") return null;

    url = url.trim();

    try {
        const parsed = new URL(url.includes("://") ? url : `https://${url}`);

        const hostname = parsed.hostname.toLowerCase();

        const v = parsed.searchParams.get("v");
        if (v && v.length >= 11) return v.slice(0, 11);

        if (hostname === "youtu.be") {
            const id = parsed.pathname.split("/").filter(Boolean)[0];
            if (id && id.length >= 11) return id.slice(0, 11);
        }

        const pathSegments = parsed.pathname.split("/").filter(Boolean);

        if (pathSegments[0] === "embed" && pathSegments[1]) {
            const id = pathSegments[1];
            if (id && id.length >= 11) return id.slice(0, 11);
        }

        if (pathSegments[0] === "v" && pathSegments[1]) {
            const id = pathSegments[1];
            if (id && id.length >= 11) return id.slice(0, 11);
        }

        if (pathSegments[0] === "shorts" && pathSegments[1]) {
            const id = pathSegments[1];
            if (id && id.length >= 11) return id.slice(0, 11);
        }

        const maybeId = findFirstVideoIdInString(url);
        if (maybeId) return maybeId;

        return null;
    } catch (e) {
        const maybeId = findFirstVideoIdInString(url);
        return maybeId;
    }
};

const findFirstVideoIdInString = (input: string): string | null => {
    const regExp =
        /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
    const match = input.match(regExp);
    if (match && match[1]) return match[1];
    return null;
};
