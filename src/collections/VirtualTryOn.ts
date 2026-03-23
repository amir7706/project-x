import { CollectionConfig } from 'payload'

export const VirtualTryOn: CollectionConfig = {
  slug: 'virtual-try-on',
  defaultSort: 'name', // MOVED HERE: Out of the admin block
  admin: {
    useAsTitle: 'name',
    group: 'Product Features',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: { placeholder: 'e.g., Matte Lipstick AR Config' },
    },
    {
      name: 'vtoCategory',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      admin: {
        description: 'Which category uses this AR logic? (e.g., Lipsticks)',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'AR Configuration',
          fields: [
            {
              name: 'arType',
              type: 'select',
              required: true,
              options: [
                { label: 'Lips (Lipstick/Gloss)', value: 'lips' },
                { label: 'Eyes (Eyeshadow/Liner)', value: 'eyes' },
                { label: 'Face (Blush/Foundation)', value: 'face' },
              ],
            },
            {
              name: 'trackingPrecision',
              type: 'select',
              defaultValue: 'high',
              options: [
                { label: 'High (Best for Pro phones)', value: 'high' },
                { label: 'Standard (Faster for older phones)', value: 'standard' },
              ],
            },
          ],
        },
        {
          label: 'Visual Physics',
          fields: [
            {
              name: 'finishEffect',
              type: 'select',
              required: true,
              options: [
                { label: 'Flat Matte', value: 'matte' },
                { label: 'High Shine Gloss', value: 'gloss' },
                { label: 'Metallic Shimmer', value: 'metallic' },
                { label: 'Sheer Tint', value: 'sheer' },
              ],
            },
            {
              name: 'reflectionIntensity',
              type: 'number',
              admin: { 
                description: 'How much light reflects (0.0 to 1.0)',
                step: 0.1,
              },
            },
            {
              name: 'blurAmount',
              type: 'number',
              admin: { description: 'Softness of edges (0.0 to 1.0)' },
            },
          ],
        },
      ],
    },
  ],
}