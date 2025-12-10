import { factories } from "@strapi/strapi";
import { getVideoData } from "../services/youtube";

export default factories.createCoreController("api::in-the-new.in-the-new", ({ strapi }) => ({
    async create(ctx) {
        // ✅ Support both structures: with or without `.data`
        const body = (ctx.request.body as any)?.data || ctx.request.body;
        console.log("🧩 Incoming create data:", body);

        if (body?.mediaType === "video" && body?.url) {
            console.log("🎥 YouTube URL detected:", body.url);
            const videoData = await getVideoData(body.url);
            console.log("✅ YouTube data fetched:", videoData);

            if (videoData) {
                body.title = videoData.title;
                body.topic = videoData.description;
                body.thumbnail = videoData.thumbnail;
                body.mediaHouse = videoData.channelTitle;
            }
        }

        // ✅ Save modified entry
        const entry = await strapi.entityService.create("api::in-the-new.in-the-new", {
            data: body,
        });

        return entry;
    },

    async update(ctx) {
        const { id } = ctx.params;
        const body = (ctx.request.body as any)?.data || ctx.request.body;
        console.log("🧩 Incoming update data:", body);

        if (body?.mediaType === "video" && body?.url) {
            console.log("🎥 YouTube URL detected:", body.url);
            const videoData = await getVideoData(body.url);
            console.log("✅ YouTube data fetched:", videoData);

            if (videoData) {
                body.title = videoData.title;
                body.topic = videoData.description;
                body.thumbnail = videoData.thumbnail;
                body.mediaHouse = videoData.channelTitle;
            }
        }

        const entry = await strapi.entityService.update("api::in-the-new.in-the-new", id, {
            data: body,
        });

        return entry;
    },
}));
