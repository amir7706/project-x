import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    // Public access for viewing images
    read: () => true,
    // Management restricted to logged-in users
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  upload: {
    staticDir: 'media',
    // REMOVED: Forced image cropping - slider uses object-cover to fit any image
    // Images will now upload at original size, Next.js handles the display fit
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
      },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/*'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      // 2. Removed "required: true" so you aren't forced to type an alt tag every time
      required: false, 
    },
  ],
}