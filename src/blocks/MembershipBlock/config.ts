import type { Block } from 'payload'

export const MembershipBlock: Block = {
  slug: 'membershipBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Membership options',
    },
    {
      name: 'plans',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 3,
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          label: 'Plan Name (e.g. Starter)',
        },
        {
          name: 'price',
          type: 'text',
          required: true,
          label: 'Price (e.g. $19)',
        },
        {
          name: 'period',
          type: 'text',
          label: 'Period (e.g. /month)',
          defaultValue: '/month',
        },
        {
          name: 'features',
          type: 'array',
          fields: [
            {
              name: 'text',
              type: 'text',
            },
          ],
        },
        {
          name: 'buttonText',
          type: 'text',
          defaultValue: 'SUBSCRIBE NOW',
        },
        {
          name: 'isPro',
          type: 'checkbox',
          label: 'Is Popular/Pro Plan?',
        },
      ],
    },
  ],
  interfaceName: 'MembershipBlock',
}
