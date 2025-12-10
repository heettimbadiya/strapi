import { getVideoData } from "../../services/youtube";

export default {
    async beforeCreate(event) {
        const { data } = event.params;

        if (data?.mediaType === "video" && data?.url) {
            const videoData = await getVideoData(data.url);

            if (videoData) {
                if (!data.title) data.title = videoData.title;
                if (!data.topic) data.topic = videoData.description;
                if (!data.thumbnail) data.thumbnail = videoData.thumbnail;
                if (!data.mediaHouse) data.mediaHouse = videoData.channelTitle;

                // ⭐ New: Auto-set newsDate ONLY if empty
                if (!data.newsDate && videoData.publishedAt) {
                    data.newsDate = videoData.publishedAt;
                }
            }
        }
    },

    async beforeUpdate(event) {
        const { data } = event.params;

        if (data?.mediaType === "video" && data?.url) {
            const videoData = await getVideoData(data.url);

            if (videoData) {
                if (!data.title) data.title = videoData.title;
                if (!data.topic) data.topic = videoData.description;
                if (!data.thumbnail) data.thumbnail = videoData.thumbnail;
                if (!data.mediaHouse) data.mediaHouse = videoData.channelTitle;

                // ⭐ New: Auto-set newsDate ONLY if empty
                if (!data.newsDate && videoData.publishedAt) {
                    data.newsDate = videoData.publishedAt;
                }
            }
        }
    },
};
