import { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  defaultSort: 'name',
  admin: {
    useAsTitle: 'name',
    group: 'Inventory',
  },
  hooks: {
    beforeChange: [
      async ({ data }) => {
        const processVariants = async () => {
          // --- 1. BASE PRICE AUTO-MATH ---
          if (data.baseOriginalPrice && data.baseSellingPrice) {
            data.baseDiscountPercent = Math.round(
              ((data.baseOriginalPrice - data.baseSellingPrice) / data.baseOriginalPrice) * 100,
            )
          }

          // --- 2. VARIANT PRICE AUTO-MATH ---
          if (data.variants && data.variants.length > 0) {
            if (data.variants.length > 10) {
              await new Promise((resolve) => setImmediate(resolve))
            }

            data.variants = data.variants.map((v: any) => {
              const vOrig = v.variantOriginalPrice || data.baseOriginalPrice
              const vSell = v.variantSellingPrice || data.baseSellingPrice
              return {
                ...v,
                variantOriginalPrice: vOrig,
                variantSellingPrice: vSell,
                variantDiscountPercent: Math.round(((vOrig - vSell) / vOrig) * 100),
              }
            })
          }
          return data
        }

        return await processVariants()
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: { position: 'sidebar' },
      hooks: {
        beforeValidate: [
          ({ value, data }) =>
            !value && data?.name
              ? data.name
                  .toLowerCase()
                  .replace(/ /g, '-')
                  .replace(/[^\w-]+/g, '')
              : value,
        ],
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Feature on Homepage / Related',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'seasonal',
      type: 'checkbox',
      label: 'Show in Seasonal Collection',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Will appear in the Seasonal Edit section on homepage',
      },
    },

    // --- UPDATED STATS SECTION WITH TOTAL STARS ---
    {
      name: 'stats',
      type: 'group',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
      fields: [
        {
          name: 'totalReviews',
          type: 'number',
          defaultValue: 0,
          admin: { description: 'Total published reviews' },
        },
        {
          name: 'averageRating',
          type: 'number',
          defaultValue: 0,
          admin: { description: 'Average score (1-5)' },
        },
        {
          name: 'totalStarsSum', // ADDED THIS FIELD
          type: 'number',
          defaultValue: 0,
          admin: { description: 'The mathematical sum of all stars' },
        },
      ],
    },

    {
      type: 'tabs',
      tabs: [
        {
          label: 'Pricing & Promotion',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'baseOriginalPrice', type: 'number', required: true },
                { name: 'baseSellingPrice', type: 'number', required: true },
                { name: 'baseDiscountPercent', type: 'number', admin: { readOnly: true } },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'promoBadge',
                  type: 'select',
                  label: 'Marketing Badges',
                  hasMany: true,
                  options: [
                    { label: 'New', value: 'new' },
                    { label: 'Best Seller', value: 'best-seller' },
                    { label: 'Featured', value: 'featured' },
                    { label: 'Sale', value: 'flash' },
                  ],
                  admin: {
                    description: 'Select one or more badges to show on the product card.',
                  },
                },
                { name: 'excludeFromPromotions', type: 'checkbox', defaultValue: false },
              ],
            },
            { name: 'videoUrl', type: 'text', admin: { placeholder: 'YouTube URL' } },
          ],
        },
        {
          label: 'Organization',
          fields: [
            { name: 'brand', type: 'relationship', relationTo: 'brands', required: true },
            {
              name: 'mainCategory',
              type: 'relationship',
              relationTo: 'categories',
              required: true,
              filterOptions: { parent: { exists: false } },
            },
            {
              name: 'subCategory',
              type: 'relationship',
              relationTo: 'categories',
              admin: { condition: (data) => !!data?.mainCategory },
              filterOptions: ({ data }) => ({ parent: { equals: data.mainCategory } }),
            },
            { name: 'soldBy', type: 'relationship', relationTo: 'partners', required: true },
          ],
        },
        {
          label: 'Shades & Variants',
          fields: [
            {
              name: 'variants',
              type: 'array',
              required: true,
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'shadeName',
                      type: 'text',
                      required: true,
                      admin: { placeholder: 'e.g. Matte Red or 50ml Bottle' },
                    },
                    { name: 'tagline', type: 'text', admin: { placeholder: 'Top Banner Tagline' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'size',
                      type: 'text',
                      admin: { placeholder: 'e.g. 50ml, 100g, or XL' },
                    },
                    {
                      name: 'inventory',
                      type: 'number',
                      required: true,
                      defaultValue: 0,
                      admin: { placeholder: 'Stock Quantity' },
                    },
                  ],
                },
                { name: 'variantShortDescription', type: 'textarea' },
                {
                  name: 'variantHighlights',
                  type: 'group',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'label1', type: 'text', defaultValue: 'Concern' },
                        { name: 'value1', type: 'text' },
                      ],
                    },
                    {
                      type: 'row',
                      fields: [
                        { name: 'label2', type: 'text', defaultValue: 'Formulation' },
                        { name: 'value2', type: 'text' },
                      ],
                    },
                    {
                      type: 'row',
                      fields: [
                        { name: 'label3', type: 'text', defaultValue: 'Preference' },
                        { name: 'value3', type: 'text' },
                      ],
                    },
                  ],
                },
                {
                  label: 'Variant Pricing & VTO',
                  type: 'collapsible',
                  admin: { initCollapsed: true },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'variantOriginalPrice', type: 'number' },
                        { name: 'variantSellingPrice', type: 'number' },
                        {
                          name: 'variantDiscountPercent',
                          type: 'number',
                          admin: { readOnly: true },
                        },
                      ],
                    },
                    {
                      type: 'row',
                      fields: [
                        { name: 'variantMobilePrice', type: 'number' },
                        { name: 'variantNewUserPrice', type: 'number' },
                      ],
                    },
                    { name: 'vtoConfig', type: 'relationship', relationTo: 'virtual-try-on' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'colorHex',
                      type: 'text',
                      admin: { placeholder: '#FFFFFF (Leave blank for no color)' },
                    },
                    {
                      name: 'variantFeaturedImage',
                      type: 'upload',
                      relationTo: 'media',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'variantGallery',
                  type: 'array',
                  fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
                },
              ],
            },
          ],
        },
        {
          label: 'Content & Ingredients',
          fields: [
            { name: 'description', type: 'richText' },
            { name: 'ingredients', type: 'richText' },
            { name: 'howToUse', type: 'richText' },
            {
              name: 'formulation',
              type: 'select',
              options: ['Liquid', 'Cream', 'Powder', 'Gel', 'Stick', 'Serum'],
            },
          ],
        },
      ],
    },
  ],
}
