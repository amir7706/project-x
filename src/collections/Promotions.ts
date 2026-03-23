import { CollectionConfig } from 'payload'

export const Promotions: CollectionConfig = {
  slug: 'promotions',
  admin: {
    useAsTitle: 'name',
    group: 'Marketing',
    defaultColumns: ['name', 'promoType', 'discountValue', 'startDate', 'endDate'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        // --- TAB 1: VISUAL ASSETS ---
        {
          label: 'Promotion Banners',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'desktopBanner', type: 'upload', relationTo: 'media', required: true },
                { name: 'mobileBanner', type: 'upload', relationTo: 'media', required: true },
              ]
            },
            { name: 'bannerLink', type: 'text' }
          ]
        },
        // --- TAB 2: RULES & PRICING ---
        {
          label: 'Rules & Logic',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'promoType',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Percentage (%)', value: 'percentage' },
                    { label: 'Fixed Amount (BDT)', value: 'fixed' },
                  ],
                  admin: { width: '50%' }
                },
                {
                  name: 'discountValue',
                  type: 'number',
                  required: true,
                  admin: { width: '50%' }
                },
              ]
            },
            {
              type: 'row',
              fields: [
                { name: 'startDate', type: 'date', required: true, admin: { width: '50%' } },
                { name: 'endDate', type: 'date', required: true, admin: { width: '50%' } },
              ]
            },
          ]
        },
        // --- TAB 3: COUPON & LIMITS (NEW) ---
        {
          label: 'Coupon & Usage Limits',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'isCouponRequired',
                  type: 'checkbox',
                  label: 'Is this a Coupon-Only offer?',
                  defaultValue: false,
                  admin: { description: 'If checked, discount only applies when code is entered.' }
                },
                {
                  name: 'couponCode',
                  type: 'text',
                  admin: { 
                    condition: (data) => data.isCouponRequired,
                    placeholder: 'e.g. SAVE50' 
                  }
                },
              ]
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'usageLimitPerUser',
                  type: 'number',
                  label: 'Limit Per User',
                  defaultValue: 1,
                  admin: { description: 'How many times can 1 customer use this?', width: '50%' }
                },
                {
                  name: 'totalUsageLimit',
                  type: 'number',
                  label: 'Total Global Limit',
                  admin: { description: 'Stop promotion after X total uses (e.g. first 500 users)', width: '50%' }
                },
              ]
            },
            {
              name: 'platformRestriction',
              type: 'select',
              defaultValue: 'both',
              options: [
                { label: 'Website & App', value: 'both' },
                { label: 'App Only', value: 'app' },
                { label: 'Website Only', value: 'web' },
              ]
            }
          ]
        },
        // --- TAB 4: TARGETING ---
        {
          label: 'Targeting',
          fields: [
            {
              name: 'appliesTo',
              type: 'select',
              defaultValue: 'all',
              options: [
                { label: 'All Products', value: 'all' },
                { label: 'Specific Category', value: 'category' },
                { label: 'Specific Brand', value: 'brand' },
                { label: 'Specific Products', value: 'products' },
              ],
            },
            {
              name: 'targetCategory',
              type: 'relationship',
              relationTo: 'categories',
              hasMany: true,
              admin: { condition: (data) => data.appliesTo === 'category' }
            },
            {
              name: 'targetBrand',
              type: 'relationship',
              relationTo: 'brands',
              hasMany: true,
              admin: { condition: (data) => data.appliesTo === 'brand' }
            },
            {
              name: 'targetProducts',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              admin: { condition: (data) => data.appliesTo === 'products' }
            }
          ]
        }
      ]
    }
  ]
}