import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// Optional shorter <title> for search results when the headline is long (the on-page H1 is unchanged).
			seoTitle: z.string().optional(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			// Optional exact release time for posts prepared ahead of publication.
			publishAt: z.coerce.date().optional(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			// Optional slides shown as a carousel in place of the hero on the post page. heroImage still
			// supplies the social card and the post's thumbnail in lists.
			heroGallery: z
				.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
				.default([]),
			tags: z.array(z.string()).default([]),
			// The answer up front: 2-4 short bullets shown above the article as "The short version".
			takeaways: z.array(z.string()).default([]),
			// Reader questions answered at the end of the post and published as FAQPage structured data.
			// Answers are plain text and must restate what the post itself says.
			faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
		}),
});

export const collections = { blog };
