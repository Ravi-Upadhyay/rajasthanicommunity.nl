/**
 * RcnCommunicationCopyFactory.ts
 * --------------------------------------------------------------------------
 * Centralizes page copy (headings, body text, SEO title/description) in
 * one place, the same way the reference site's UrCommunicationCopyFactory
 * does — see project_instructions.md §3 ("Rcn prefix... mirroring the
 * reference's Ur convention"). Pages call `.create()` and destructure the
 * section they need:
 *
 *   const { home } = RcnCommunicationCopyFactory.create();
 *
 * Why a class with a static method instead of just exporting an object?
 * Purely to match the reference project's existing pattern — see
 * src/factories/urCommunicationCopyFactory.ts in the reference site for
 * the original.
 */
type CommunityPlatform = 'whatsapp' | 'youtube' | 'instagram' | 'facebook' | 'email';

type CommunityLink = {
    label: string;
    href: string;
    platform: CommunityPlatform;
};

type GlobalCopy = {
    orgName: string;
    orgLegal: string;
    email: string;
    communityLinks: CommunityLink[];
};

type HomeCopy = {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    stats: string;
    photoCaption: string;
};

type EventCopy = {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    body: string;
    pastHeading: string;
};

type SocialPlatform = 'whatsapp' | 'youtube' | 'instagram' | 'facebook' | 'email';

type SocialCardCopy = {
    name: string;
    platform: SocialPlatform;
    handle: string;
    description: string;
    stat: string;
    ctaLabel: string;
    url: string;
    borderClass: string;
};

type ConnectCopy = {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    body: string;
    whatsapp: {
        label: string;
        title: string;
        detail: string;
        cta: string;
        url: string;
    };
    socials: SocialCardCopy[];
    volunteer: {
        title: string;
        detail: string;
        cta: string;
        url: string;
    };
};

class RcnCommunicationCopyFactory {
    static create(): {
        global: GlobalCopy;
        home: HomeCopy;
        events: EventCopy;
        connect: ConnectCopy;
    } {
        const emailAddress = 'rajasthanicommunitynetherlands@gmail.com';
        const communityLinks: CommunityLink[] = [
            {
                label: 'WhatsApp',
                href: '#',
                platform: 'whatsapp',
            },
            {
                label: 'YouTube',
                href: 'https://www.youtube.com/@RajasthaniCommunityNetherlands',
                platform: 'youtube',
            },
            {
                label: 'Instagram',
                href: 'https://www.instagram.com/rajasthani_community_nl',
                platform: 'instagram',
            },
            {
                label: 'Facebook',
                href: 'https://facebook.com/people/Rajasthani-Community-Netherlands/61574706179641',
                platform: 'facebook',
            },
            {
                label: 'Email',
                href: `mailto:${emailAddress}`,
                platform: 'email',
            },
        ];

        return {
            // Shared across Header/Footer — org identity, not page-specific copy.
            global: {
                orgName: 'Rajasthani Community Netherlands',
                orgLegal: 'Stichting RCN · KvK 00000000', // TODO: replace with the real KvK number before launch
                email: emailAddress,
                communityLinks,
            },
            home: {
                title: 'Rajasthani Community NL | Connecting Rajasthanis in the Netherlands',
                description: 'A community for Rajasthanis living in the Netherlands — events, culture, and connection.',
                eyebrow: 'पधारो म्हारे देस',
                // \n marks a line break — src/pages/index.astro splits this
                // on \n and renders each line as its own <span class="block">.
                heading: 'Rajasthani families,\nat home in the\nNetherlands.',
                body: 'We celebrate culture, heritage of Rajasthan — with the whole community, in a hired hall, in the rain. Just moved here? You already have people.',
                primaryCta: 'See upcoming events',
                secondaryCta: 'Connect with us',
                stats: '200+ families · All across the Netherlands',
                photoCaption: 'community photo — jharokha arch crop',
            },
            events: {
                title: 'Events | Rajasthani Community NL',
                description: 'Upcoming and past events hosted by the Rajasthani Community in the Netherlands.',
                eyebrow: 'कार्यक्रम',
                heading: 'Events',
                body: 'Everything we host, newest first. Dates, halls, parking and what the food situation is — no guessing.',
                pastHeading: 'Past',
            },
            connect: {
                title: 'Connect With Us | Rajasthani Community NL',
                description: 'Follow and connect with the Rajasthani Community NL on social media.',
                eyebrow: 'जुड़िए',
                heading: 'Connect with us',
                body: 'Welcome! Connection is the very first step to build a strong community. Find yourself at home, here.',
                // The featured WhatsApp card (src/pages/connect.astro) reads
                // from this nested object rather than flat fields, since it's
                // one distinct "component" of copy (label + title + detail + CTA).
                whatsapp: {
                    label: 'START HERE',
                    title: 'WhatsApp Community',
                    detail: 'Multiple groups · 300+ members · New to NL? Say hi in #newcomers.',
                    cta: 'Join the community',
                    url: '#', // TODO: real WhatsApp invite link
                },
                socials: [
                    {
                        name: 'Instagram',
                        platform: 'instagram',
                        handle: '@rajasthani_community_nl',
                        description: 'Reels from every event, story polls for the next one.',
                        stat: '2.4K followers',
                        ctaLabel: 'Follow →',
                        url: 'https://www.instagram.com/rajasthani_community_nl',
                        borderClass: 'border-t-accent',
                    },
                    {
                        name: 'Facebook',
                        platform: 'facebook',
                        handle: '/RajasthaniCommunityNL',
                        description: 'Event pages, RSVPs and the full photo albums.',
                        stat: '1.8K members',
                        ctaLabel: 'Follow →',
                        url: 'https://facebook.com/people/Rajasthani-Community-Netherlands/61574706179641',
                        borderClass: 'border-t-secondary',
                    },
                    {
                        name: 'YouTube',
                        platform: 'youtube',
                        handle: '@RajasthaniCommunityNetherlands',
                        description: 'Full folk performances and Ghoomar tutorials.',
                        stat: '740 subscribers',
                        ctaLabel: 'Subscribe →',
                        url: 'https://www.youtube.com/@RajasthaniCommunityNetherlands',
                        borderClass: 'border-t-primary',
                    },
                    {
                        name: 'Email',
                        platform: 'email',
                        handle: emailAddress,
                        description: 'Sponsorships, press, or anything that needs a paper trail.',
                        stat: 'Reply in ~2 days',
                        ctaLabel: 'Write →',
                        url: `mailto:${emailAddress}`,
                        borderClass: 'border-t-tertiary',
                    },
                ],
                volunteer: {
                    title: 'Help us run it',
                    detail: 'Volunteers set up the hall, mind the mic and count the thalis. Two hours, once a year.',
                    cta: 'Volunteer →',
                    url: '#', // TODO: real volunteer sign-up link
                },
            },
        };
    }
}

export default RcnCommunicationCopyFactory;
