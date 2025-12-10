export default ({ env }) => ({
    upload: {
        config: {
            provider: 'aws-s3',
            providerOptions: {
                s3Options: {
                    credentials: {
                        accessKeyId: env('AWS_ACCESS_KEY_ID'),
                        secretAccessKey: env('AWS_ACCESS_SECRET'),
                    },
                    region: env('AWS_REGION'),
                    params: {
                        Bucket: env('AWS_BUCKET_NAME'),
                        CacheControl: 'public, max-age=31536000, immutable',
                    },
                },
                cdn: `https://${env('AWS_BUCKET_NAME')}.s3.${env('AWS_REGION')}.amazonaws.com`,
                forcePathStyle: false,
            },
            actionOptions: {
                upload: {
                    ACL: undefined,
                },
                uploadStream: {
                    ACL: undefined,
                },
                delete: {},
            },
            breakpoints: {},
        },
    },
    seo: {
        enabled: true,
    },
    'strapi-phone-validator-5': {
        enabled: true,
    },
});
