/**
 * While We're Here: Faith Cards — shared facts, campaign links, and guide pages.
 * Product claims in this file are limited to what the app actually does.
 * The provider token is the public App Store campaign token documented in PROMOS.md.
 */
import { PERSON_ID, WEBSITE_ID, absoluteUrl, breadcrumbSchema } from '../lib/seo';

export const APP_NAME = "While We're Here: Faith Cards";
export const APP_STORE_ID = '6810424599';
export const APP_PATH = '/while-were-here/';
export const APP_SCHEMA_ID = 'https://randyventures.com/while-were-here/#app';
export const APP_STORE_URL =
	'https://apps.apple.com/us/app/while-were-here-faith-cards/id6810424599';

/** Public campaign provider token. Not a secret. See PROMOS.md. */
export const PROVIDER_TOKEN = '128485870';

export const GUIDE_PUBLISHED = '2026-12-08';

export interface Prompt {
	text: string;
	follow?: string;
}

export interface Guide {
	slug: string;
	title: string;
	h1: string;
	description: string;
	crumb: string;
	/** Short label for cards, search, and related links. */
	linkTitle: string;
	summary: string;
	lead: string;
}

export const guides: Guide[] = [
	{
		slug: 'christian-conversation-starters',
		title: 'Christian Conversation Starters for Families & Small Groups (Free)',
		h1: "Christian Conversation Starters That Don't Feel Like a Sermon",
		description:
			'Thirty Christian conversation starters for families, couples, and small groups, from light questions to prayer, with optional follow-ups you can skip.',
		crumb: 'Conversation starters',
		linkTitle: 'Christian conversation starters',
		summary: 'Thirty questions from laughter to prayer, with room to pass.',
		lead: "Thirty questions you can read out loud tonight, from easy laughter to prayer. I wrote them for families, couples, and church small groups, including tables where not everyone believes the same things.",
	},
	{
		slug: 'small-group-icebreaker-questions',
		title: 'Church Small Group Icebreaker Questions You Can Use Tonight',
		h1: 'Church Small Group Icebreakers You Can Use Tonight',
		description:
			'Church small group icebreakers in three tiers — laughter, stories, and faith — with a pass rule and a time limit so you can use them tonight.',
		crumb: 'Small group icebreakers',
		linkTitle: 'Small group icebreakers',
		summary: 'Three tiers a leader can run tonight, with a pass rule and a clock.',
		lead: 'A laughter tier, a story tier, and a faith tier, plus the two rules that keep a small group from feeling like a performance: anyone can pass, and you stop on time.',
	},
	{
		slug: 'christian-conversation-cards-app',
		title: 'Christian Conversation Cards App for iPhone & iPad | 25 Free Cards',
		h1: 'A Christian Conversation Cards App for iPhone and iPad',
		description:
			'While We\u2019re Here: Faith Cards is an offline Christian conversation cards app. 100 original questions, four decks, 25 free, then one $9.99 purchase. No subscription.',
		crumb: 'The app',
		linkTitle: 'The iPhone and iPad app',
		summary: '100 original cards, four decks, 25 free, no subscription.',
		lead: "While We're Here: Faith Cards is an offline conversation card game for iPhone and iPad. One hundred original questions, four decks, and a follow-up that stays hidden until someone taps. Twenty-five cards are free.",
	},
	{
		slug: 'app-like-not-just-sundays',
		title: 'Conversation Card App Like Not Just Sundays (Not Affiliated)',
		h1: 'Looking for a Conversation Card App Like Not Just Sundays?',
		description:
			'An independent iPhone conversation card app inspired by a physical deck. Not affiliated with Not Just Sundays. Honest comparison of the deck and the app.',
		crumb: 'Not Just Sundays',
		linkTitle: 'Like Not Just Sundays?',
		summary: 'An honest comparison. This app is not affiliated with the deck.',
		lead: "If you wanted faith conversation cards and ended up here, this is the plain version. While We're Here is my own app. A physical deck showed me the idea was worth building. This is not that deck.",
	},
	{
		slug: 'family-dinner-questions',
		title: 'Christian Family Dinner Questions by Age and Season',
		h1: 'Christian Family Dinner Questions for the Ages at Your Table',
		description:
			'Christian family dinner questions for little kids, teens, and the whole table, including Christmas and mixed-faith nights. Read them out loud.',
		crumb: 'Family dinner questions',
		linkTitle: 'Family dinner questions',
		summary: 'Questions by age and season, including Christmas and mixed-faith tables.',
		lead: 'Questions for the actual ages at your table, plus a few for Christmas, ordinary Tuesdays, and the car. Written so a mixed-faith table can use them without anyone getting cornered.',
	},
	{
		slug: 'free-printable-questions',
		title: 'Free Printable Christian Conversation Questions',
		h1: 'Free Printable Conversation Questions for Dinner',
		description:
			'Print about 20 original Christian conversation questions for dinner. No email gate. Or play 25 cards free in the While We\u2019re Here app.',
		crumb: 'Free printable',
		linkTitle: 'Free printable questions',
		summary: 'About 20 questions you can print. No email, no account.',
		lead: 'Twenty original questions you can print, fold, or save as a PDF from the print dialog. No email and no account. When you want a deck on your phone, twenty-five cards in the app are free.',
	},
];

export const guidePath = (slug: string) => `/while-were-here/${slug}/`;

export const guideOgPath = (slug: string) => `/og/wwh-${slug}.png`;

export const LANDING_OG_PATH = '/og/wwh.png';

export function guideBySlug(slug: string): Guide {
	const guide = guides.find((item) => item.slug === slug);
	if (!guide) throw new Error(`Unknown While We're Here guide: ${slug}`);
	return guide;
}

/** App Store campaign link. `ct` is the page slug or a short source name. */
export function campaignUrl(ct: string): string {
	if (!/^[A-Za-z0-9-]{1,40}$/.test(ct)) {
		throw new Error(`Invalid App Store campaign token: ${ct}`);
	}
	const url = new URL(APP_STORE_URL);
	url.searchParams.set('pt', PROVIDER_TOKEN);
	url.searchParams.set('ct', ct);
	url.searchParams.set('mt', '8');
	return url.href;
}

export function itemListSchema(id: string, name: string, prompts: Prompt[]) {
	return {
		'@type': 'ItemList',
		'@id': id,
		name,
		numberOfItems: prompts.length,
		itemListElement: prompts.map((prompt, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: prompt.text,
			...(prompt.follow ? { description: `Optional follow-up: ${prompt.follow}` } : {}),
		})),
	};
}

export function guideSchemas(slug: string, extra: Record<string, unknown>[] = [], mainEntityId?: string) {
	const guide = guideBySlug(slug);
	const path = guidePath(slug);
	const url = absoluteUrl(path);
	return [
		{
			'@type': 'Article',
			'@id': `${url}#article`,
			headline: guide.h1,
			name: guide.title,
			description: guide.description,
			url,
			mainEntityOfPage: url,
			image: absoluteUrl(guideOgPath(slug)),
			datePublished: GUIDE_PUBLISHED,
			dateModified: GUIDE_PUBLISHED,
			inLanguage: 'en-US',
			author: { '@id': PERSON_ID },
			publisher: { '@id': PERSON_ID },
			isPartOf: { '@id': WEBSITE_ID },
			about: { '@id': APP_SCHEMA_ID },
			...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
		},
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: "While We're Here", path: APP_PATH },
			{ name: guide.crumb, path },
		]),
		...extra,
	];
}
