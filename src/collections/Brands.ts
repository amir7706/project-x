import { CollectionConfig } from 'payload'

export const Brands: CollectionConfig = {
  slug: 'brands',
  defaultSort: 'name',
  admin: {
    useAsTitle: 'name',
  },
  hooks: {
    afterRead: [
      async ({ doc, req }) => {
        const products = await req.payload.find({
          collection: 'products',
          where: {
            brand: { equals: doc.id },
          },
          limit: 0,
          depth: 0,
        })

        if (products.docs && products.docs.length > 0) {
          // Using (prod as any) to bypass the TypeScript "Property does not exist" error
          const totalReviews = products.docs.reduce(
            (sum, prod) => sum + (Number((prod as any).reviewCount) || 0),
            0,
          )
          const totalPoints = products.docs.reduce(
            (sum, prod) =>
              sum + (Number((prod as any).rating) || 0) * (Number((prod as any).reviewCount) || 1),
            0,
          )
          const avg = totalReviews > 0 ? totalPoints / totalReviews : 0

          return {
            ...doc,
            averageRating: parseFloat(avg.toFixed(1)),
            totalReviews: totalReviews,
          }
        }

        return {
          ...doc,
          averageRating: 0,
          totalReviews: 0,
        }
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          ({ data, value }) => {
            if (data?.name && !value) {
              return data.name
                .toLowerCase()
                .replace(/ /g, '-')
                .replace(/[^\w-]+/g, '')
            }
            if (value) {
              return value
                .toLowerCase()
                .replace(/ /g, '-')
                .replace(/[^\w-]+/g, '')
            }
            return value
          },
        ],
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Feature on Homepage',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand Identity',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: { description: 'Primary brand logo (Optimized as WebP)' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  label: 'Eyebrow Text',
                  admin: {
                    placeholder: 'e.g., The Lab Report, Heritage Rituals',
                    description: 'Small text shown above brand name on homepage',
                  },
                },
                {
                  name: 'headline',
                  type: 'text',
                  label: 'Headline',
                  admin: {
                    placeholder: 'e.g., Scientific Minimalist',
                    description: 'Main headline shown on homepage',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'countryFlags',
                  type: 'upload',
                  relationTo: 'media',
                  admin: { description: 'Upload a flag icon (PNG or SVG)' },
                },
                {
                  name: 'flagSize',
                  type: 'number',
                  admin: {
                    placeholder: '24',
                    description: 'Width in pixels for the frontend',
                  },
                  defaultValue: 24,
                },
              ],
            },
            {
              name: 'brandBannerDesktop',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Desktop Hero Banner or GIF (1920px width)' },
            },
            {
              name: 'brandBannerTablet',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Tablet Hero Banner (1024px width)' },
            },
            {
              name: 'brandBannerMobile',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Mobile Hero Banner (600px width)' },
            },
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Hero image for brand focus section on homepage (Aspect ratio 4:5 recommended)',
              },
            },
            {
              name: 'originCountry',
              type: 'text',
              admin: { placeholder: 'United Kingdom' },
            },
            { name: 'website', type: 'text' },
            { name: 'phone', type: 'text' },
          ],
        },
        {
          label: 'Marketing & SEO',
          fields: [
            {
              name: 'description',
              type: 'textarea',
              admin: { description: 'The official Brand Story' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'averageRating',
                  type: 'number',
                  admin: {
                    readOnly: true,
                    description: 'Automatically calculated from product ratings',
                    placeholder: '5.0',
                  },
                },
                {
                  name: 'totalReviews',
                  type: 'number',
                  admin: {
                    readOnly: true,
                    description: 'Automatically calculated total reviews',
                    placeholder: '150',
                  },
                },
              ],
            },
            { name: 'isPremium', type: 'checkbox', defaultValue: false },
            { name: 'metaTitle', type: 'text' },
            { name: 'metaDescription', type: 'textarea' },
          ],
        },
      ],
    },
  ],
}
