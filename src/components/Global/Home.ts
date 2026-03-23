import { GlobalConfig } from 'payload'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'mobileHeroSlider',
      type: 'array',
      label: 'Mobile Hero Slider',
      fields: [
        {
          name: 'headline',
          type: 'text',
          label: 'Headline',
        },
        {
          name: 'headlineColor',
          type: 'text',
          label: 'Headline Text Color (Hex or Tailwind)',
          defaultValue: '#ffffff',
        },
        {
          name: 'sub',
          type: 'text',
          label: 'Sub-headline',
        },
        {
          name: 'contentPosition',
          type: 'select',
          label: 'Text Position',
          // FIXED: This must match one of the 'value' strings below
          defaultValue: 'items-center',
          options: [
            { label: 'Top', value: 'items-start pt-10' },
            { label: 'Center', value: 'items-center' },
            { label: 'Bottom', value: 'items-end pb-10' },
          ],
        },
        {
          name: 'overlayOpacity',
          type: 'select',
          label: 'Black Shadow (Overlay) Intensity',
          // FIXED: Ensured this matches one of the values below
          defaultValue: 'bg-black/50',
          options: [
            { label: 'None', value: 'bg-transparent' },
            { label: 'Light', value: 'bg-black/20' },
            { label: 'Medium', value: 'bg-black/50' },
            { label: 'Heavy', value: 'bg-black/80' },
          ],
        },
        {
          name: 'productImage',
          type: 'upload',
          relationTo: 'media',
          required: false,
          label: 'Slider Image',
        },
        {
          name: 'imageFit',
          type: 'select',
          label: 'Image Fit',
          defaultValue: 'cover',
          options: [
            { label: 'Cover (Crop to fill)', value: 'cover' },
            { label: 'Contain (Fit whole image)', value: 'contain' },
            { label: 'Fill (Stretch to fit)', value: 'fill' },
            { label: 'None (Original size)', value: 'none' },
          ],
        },
        {
          name: 'link',
          type: 'text',
          label: 'Link URL',
        },
        {
          name: 'buttonText',
          type: 'text',
          label: 'Button Text',
          defaultValue: 'Shop Collection',
        },
        {
          name: 'showButton',
          type: 'checkbox',
          label: 'Show Button',
          defaultValue: true,
        },
      ],
    },
    {
      name: 'desktopHero',
      type: 'array',
      label: 'Desktop Hero Section',
      maxRows: 1,
      fields: [
        {
          name: 'showDesktopHero',
          type: 'checkbox',
          label: 'Show Desktop Hero',
          defaultValue: true,
        },
        {
          name: 'mainHero',
          type: 'group',
          label: 'Main Hero (Left)',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', label: 'Hero Image' },
            { name: 'badge', type: 'text', label: 'Badge Text' },
            {
              name: 'badgeColor',
              type: 'text',
              label: 'Badge Color (Tailwind)',
              defaultValue: 'bg-primary-container',
            },
            { name: 'headline', type: 'text', label: 'Headline' },
            {
              name: 'headlineColor',
              type: 'text',
              label: 'Headline Color',
              defaultValue: '#ffffff',
            },
            {
              name: 'overlay',
              type: 'select',
              label: 'Overlay',
              defaultValue: 'bg-gradient-to-r from-black/40 to-transparent',
              options: [
                { label: 'None', value: 'bg-transparent' },
                { label: 'Light Gradient', value: 'bg-gradient-to-r from-black/20 to-transparent' },
                {
                  label: 'Medium Gradient',
                  value: 'bg-gradient-to-r from-black/40 to-transparent',
                },
                { label: 'Heavy Gradient', value: 'bg-gradient-to-r from-black/60 to-transparent' },
                { label: 'Solid Light', value: 'bg-black/20' },
                { label: 'Solid Medium', value: 'bg-black/40' },
                { label: 'Solid Heavy', value: 'bg-black/60' },
              ],
            },
            { name: 'buttonText', type: 'text', label: 'Button Text', defaultValue: 'Shop Now' },
            { name: 'link', type: 'text', label: 'Link URL' },
          ],
        },
        {
          name: 'rightCard1',
          type: 'group',
          label: 'Right Card 1 (Top)',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', label: 'Card Image' },
            { name: 'eyebrow', type: 'text', label: 'Eyebrow Text' },
            { name: 'headline', type: 'text', label: 'Headline' },
            {
              name: 'overlay',
              type: 'select',
              label: 'Overlay',
              defaultValue: 'bg-black/20',
              options: [
                { label: 'None', value: 'bg-transparent' },
                { label: 'Light', value: 'bg-black/20' },
                { label: 'Medium', value: 'bg-black/40' },
                { label: 'Heavy', value: 'bg-black/60' },
              ],
            },
            { name: 'link', type: 'text', label: 'Link URL' },
          ],
        },
        {
          name: 'rightCard2',
          type: 'group',
          label: 'Right Card 2 (Bottom)',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media', label: 'Card Image' },
            { name: 'eyebrow', type: 'text', label: 'Eyebrow Text' },
            { name: 'headline', type: 'text', label: 'Headline' },
            {
              name: 'overlay',
              type: 'select',
              label: 'Overlay',
              defaultValue: 'bg-black/20',
              options: [
                { label: 'None', value: 'bg-transparent' },
                { label: 'Light', value: 'bg-black/20' },
                { label: 'Medium', value: 'bg-black/40' },
                { label: 'Heavy', value: 'bg-black/60' },
              ],
            },
            { name: 'link', type: 'text', label: 'Link URL' },
          ],
        },
      ],
    },
    {
      name: 'seasonalCollection',
      type: 'group',
      label: 'Seasonal Collection Section',
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Seasonal Collection Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Text',
          defaultValue: 'Seasonal Edit',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          defaultValue: 'Spring Ritual Arrivals',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          defaultValue:
            'The seasonal transition demands a lighter touch. Discover the curation for a blooming complexion.',
        },
        {
          name: 'browseButtonText',
          type: 'text',
          label: 'Browse Button Text',
          defaultValue: 'Browse Collection',
        },
        {
          name: 'browseButtonLink',
          type: 'text',
          label: 'Browse Button Link URL',
          defaultValue: '/shop',
          admin: {
            description:
              'URL for the "Browse Collection" button (e.g., /shop, /collection/seasonal)',
          },
        },
      ],
    },
  ],
}
