import { defineArrayMember, defineField, defineType } from 'sanity'
import { imageCreditField } from './imageCredit'

/**
 * Dispatches: the founders' journal in the Field Manual, at
 * /field-manual/dispatches/<slug>/. One a month, written in the first person,
 * signed by a founder. Each entry is also the argument of that month's email.
 *
 * An entry with a publishedAt in the future is held back from every listing
 * and returns 404 until the date passes, so an entry can be loaded ahead.
 */
export default defineType({
  name: 'dispatch',
  title: 'Dispatch',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      description: 'The founder who signs it. Must match a team name exactly so the byline links to the team page.',
      options: { list: ['Dan Freeman', 'Rhys Williams'] },
      initialValue: 'Dan Freeman',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      description: 'A future date holds the entry back until then.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at',
      type: 'datetime',
      description: 'Set only when the text changes after publication.',
    }),
    defineField({
      name: 'period',
      title: 'Period covered',
      type: 'string',
      description: 'Shown above the title, e.g. "January 2027" or "July 2025 to December 2026".',
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      description: 'Two sentences for the list card. Also the meta description when that is empty.',
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: 'metaTitle',
      title: 'Meta title',
      type: 'string',
      description: 'For search results, 30 to 60 characters. Leave empty to use the title.',
      validation: (Rule) => Rule.max(60).warning('Over 60 characters gets cut off in search results.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta description',
      type: 'text',
      rows: 2,
      description: 'Up to 155 characters. Leave empty to use the excerpt, which can run longer.',
      validation: (Rule) => Rule.max(155).warning('Over 155 characters gets cut off in search results.'),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'Describe what is visible in the image.',
        }),
        imageCreditField,
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      description: 'Use H2 for sections. Images can sit between paragraphs.',
      of: [
        defineArrayMember({ type: 'block' }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Alt text', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
            imageCreditField,
          ],
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    { title: 'Newest first', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'period', media: 'heroImage' },
  },
})
