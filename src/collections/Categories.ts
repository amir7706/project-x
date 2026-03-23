import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'status'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Category Name',
      required: true,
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
            return value
          },
        ],
      },
    },
    {
      name: 'type',
      type: 'select',
      label: 'Image Type',
      required: true,
      defaultValue: 'icon',
      options: [
        { label: 'Icon', value: 'icon' },
        { label: 'Image', value: 'image' },
      ],
    },
    {
      name: 'icon',
      type: 'text',
      label: 'Material Icon Name',
      admin: {
        condition: (data) => data.type === 'icon',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Category Image',
      admin: {
        condition: (data) => data.type === 'image',
      },
    },
    {
      name: 'link',
      type: 'text',
      label: 'Link URL',
      required: true,
      defaultValue: '/shop',
    },
    {
      name: 'showOnHome',
      type: 'checkbox',
      label: 'Show on Home Page',
      defaultValue: true,
    },
    {
      name: 'showOnShop',
      type: 'checkbox',
      label: 'Show on Shop Page',
      defaultValue: true,
    },
    {
      name: 'priority',
      type: 'number',
      label: 'Display Order (1 = first)',
      defaultValue: 10,
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        position: 'sidebar',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Banners & Visuals',
          fields: [
            {
              name: 'categoryIcon',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Small icon for mobile menus (SVG/PNG)' },
            },
            {
              name: 'bannerDesktop',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description: 'Main banner for Desktop (GIF/Image) - Recommended 1920px width',
              },
            },
            {
              name: 'bannerTablet',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Tablet version - Recommended 1024px width' },
            },
            {
              name: 'bannerMobile',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Mobile version - Recommended 600px width' },
            },
          ],
        },
        {
          label: 'SEO & Marketing',
          fields: [
            { name: 'metaTitle', type: 'text' },
            { name: 'metaDescription', type: 'textarea' },
          ],
        },
      ],
    },
  ],
}
