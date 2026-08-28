import { glob } from 'astro/loaders';
import { z, defineCollection } from 'astro:content';

const events = defineCollection({
    loader: glob({
        pattern: '**/[^_]*.md',
        base: './src/content/events',
    }),
    schema: z.object({
        title: z.string().min(2).max(150),
        date: z.coerce.date(),
        time: z.string().max(50).optional(),
        location: z.string().min(2).max(200),
        description: z.string().max(500),
        image: z.object({
            url: z.string(),
            alt: z.string().max(200),
        }).optional(),
        registrationUrl: z.string().url().optional(),
    }),
});

export const collections = {
    events,
};
