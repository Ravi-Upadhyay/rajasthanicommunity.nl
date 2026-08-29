/**
 * content.config.ts
 * --------------------------------------------------------------------------
 * Defines the "events" Content Collection: every file in
 * src/content/events/*.md is one event, and Astro validates its
 * frontmatter against the Zod schema below at build/dev time — a typo'd
 * or missing field fails fast with a clear error instead of silently
 * rendering `undefined` on the page.
 *
 * Astro Content Collections docs:
 * https://docs.astro.build/en/guides/content-collections/
 * Zod schema docs: https://zod.dev/
 *
 * To add a new event: drop a new .md file in src/content/events/ with
 * frontmatter matching this schema. No code changes needed — the Events
 * page (src/pages/events.astro) and Home's "next event" card both read
 * from this collection automatically, sorted by `date`.
 */
import { glob } from 'astro/loaders';
import { z, defineCollection } from 'astro:content';

const events = defineCollection({
    // `glob` loader: one collection entry per matching file. Docs:
    // https://docs.astro.build/en/reference/content-loader-reference/#built-in-loaders
    loader: glob({
        pattern: '**/[^_]*.md',
        base: './src/content/events',
    }),
    schema: z.object({
        title: z.string().min(2).max(150),
        // Optional Devanagari name, e.g. "तीज मिलन" — only set for events
        // that have one. Rendered via font-devanagari where present.
        titleDevanagari: z.string().max(100).optional(),
        date: z.coerce.date(),
        // `startsAt` is the real event start datetime, including time zone.
        // When set, it is used for sorting/filtering upcoming events and for
        // the event date badge; `date` remains the day-level value used in
        // templates and past-event summaries.
        startsAt: z.coerce.date().optional(),
        timeRange: z.string().max(50),
        venue: z.string().min(2).max(200),
        address: z.string().max(200).optional(),
        parkingNote: z.string().max(200).optional(),
        description: z.string().max(500),
        // Category badges rendered by TagPill.astro, e.g. ["FESTIVAL", "FAMILY"].
        tags: z.array(z.string()).default([]),
        pricing: z.string().max(100).optional(),

        // --- Upcoming-event fields ---
        // rsvpCount is only set once RSVPs are open; when it's absent the
        // UI shows a "Details" link instead of "RSVP — N going" (see
        // EventTimelineRow.astro / NextEventCard.astro).
        rsvpCount: z.number().int().min(0).optional(),
        rsvpUrl: z.string().default('#'),

        // --- Past-event fields ---
        // Only meaningful once the event has happened; left unset on
        // upcoming events. Used by PastEventRow.astro to build the recap line.
        recapGuests: z.number().int().min(0).optional(),
        recapPhotos: z.number().int().min(0).optional(),
        recapNote: z.string().max(100).optional(),
        recapUrl: z.string().default('#'),
    }),
});

// The collections export must be named exactly `collections` — Astro
// looks it up by that name.
export const collections = {
    events,
};
