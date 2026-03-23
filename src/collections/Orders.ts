import { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['user', 'total', 'status', 'createdAt'],
  },
  access: {
    // Users can only see their own orders, Admins can see all
    read: ({ req: { user } }) => {
      if (user?.roles?.includes('admin')) return true
      return {
        user: { equals: user?.id },
      }
    },
    create: () => true, // Usually created via checkout webhook
    update: ({ req: { user } }) => Boolean(user?.roles?.includes('admin')), // Only admins change status
    delete: ({ req: { user } }) => Boolean(user?.roles?.includes('admin')),
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
          required: true,
        },
        {
          name: 'quantity',
          type: 'number',
          min: 1,
          defaultValue: 1,
        },
        {
          name: 'priceAtPurchase',
          type: 'number',
          admin: { description: 'Price of the item when it was bought' },
        },
      ],
    },
    {
      name: 'total',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Processing', value: 'processing' },
        { label: 'Shipped', value: 'shipped' },
        { label: 'Delivered', value: 'delivered' }, // This triggers the Review ability
        { label: 'Cancelled', value: 'cancelled' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'stripePaymentIntentID',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar' },
    },
  ],
}
