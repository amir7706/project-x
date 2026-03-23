import { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

// Helper function to recalculate and save product stats
const updateProductStats = async (payload: any, productId: string | number) => {
  try {
    const allReviews = await payload.find({
      collection: 'reviews',
      depth: 0,
      pagination: false,
      where: {
        and: [
          { product: { equals: productId } },
          { status: { equals: 'published' } },
        ],
      },
      skipHooks: true,
    });

    const totalReviews = allReviews.docs.length;
    
    // Calculate the mathematical sum of all stars
    const totalStarsSum = allReviews.docs.reduce((acc: number, curr: any) => {
      return acc + (Number(curr.rating) || 0);
    }, 0);

    const averageRating = totalReviews > 0 ? totalStarsSum / totalReviews : 0;

    // Save to PostgreSQL
    await payload.update({
      collection: 'products',
      id: productId,
      depth: 0,
      data: {
        stats: {
          totalReviews: totalReviews,
          averageRating: Number(averageRating.toFixed(1)),
          totalStarsSum: totalStarsSum, // Logic added here
        },
      },
      skipHooks: true,
    });

    console.log(`✅ Stats Sync: Product ${productId} updated (Total Stars: ${totalStarsSum})`);
  } catch (err) {
    console.error("❌ Stats Sync Error:", err);
  }
}

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['product', 'userName', 'rating', 'status', 'isVerifiedPurchase'],
  },
  access: {
    read: () => true,
    create: () => true, 
    update: () => true, 
    delete: () => true,
  },
  hooks: {
    // 1. BLOCK DUPLICATES
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation === 'create') {
          const existingReview = await req.payload.find({
            collection: 'reviews',
            where: {
              and: [
                { userEmail: { equals: data.userEmail } },
                { product: { equals: data.product } }
              ]
            },
            limit: 1,
          });

          if (existingReview.totalDocs > 0) {
            throw new Error("You have already submitted a review for this product.");
          }
        }
        return data;
      }
    ],
    
    // 2. RECALCULATE STATS & CLEAR CACHE
    afterChange: [
      async ({ doc, req }) => {
        const productId = typeof doc.product === 'object' ? doc.product?.id : doc.product;
        
        if (productId) {
          // Use setImmediate to avoid slowing down the current request
          setImmediate(() => updateProductStats(req.payload, productId));
          
          try {
            const product = await req.payload.findByID({
              collection: 'products',
              id: productId,
              depth: 0,
            });
            
            if (product?.slug) {
              revalidatePath(`/products/${product.slug}`);
              console.log(`⚡ Cache Purged for: /products/${product.slug}`);
            }
          } catch (e) {
            console.error("Cache purge failed", e);
          }
        }
      },
    ],

    // 3. RECALCULATE ON DELETE
    afterDelete: [
      async ({ doc, req }) => {
        const productId = typeof doc.product === 'object' ? doc.product?.id : doc.product;
        
        if (productId) {
          setImmediate(() => updateProductStats(req.payload, productId));
          
          const product = await req.payload.findByID({
            collection: 'products',
            id: productId,
            depth: 0,
          });
          
          if (product?.slug) {
            revalidatePath(`/products/${product.slug}`);
          }
        }
      },
    ],
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Published', value: 'published' },
        { label: 'Rejected', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'isVerifiedPurchase',
      type: 'checkbox',
      defaultValue: false,
      admin: { 
        position: 'sidebar',
        description: 'Check this if the user has a confirmed order for this item.' 
      },
    },
    {
      type: 'row',
      fields: [
        { name: 'userName', type: 'text', required: true },
        { name: 'userEmail', type: 'email', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'rating',
          type: 'number',
          min: 1,
          max: 5,
          required: true,
        },
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
          required: true,
        },
      ],
    },
    { name: 'title', type: 'text', required: true },
    { name: 'comment', type: 'textarea', required: true },
    {
      name: 'reviewImages',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' }
      ],
    },
  ],
}