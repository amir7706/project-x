import { CollectionConfig } from 'payload'

// Change 'partners' to 'Partners' here
export const Partners: CollectionConfig = {
  slug: 'partners', 
  admin: { 
    useAsTitle: 'name', 
    group: 'Organization' 
  },
  fields: [
    { 
      name: 'name', 
      type: 'text', 
      required: true 
    }
  ],
}