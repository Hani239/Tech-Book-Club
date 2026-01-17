import { Block } from 'payload'

export const TestimonialBlock: Block = {
  slug: 'testimonialBlock',
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      defaultValue:
        'This book club transformed my technical reading from a solitary activity into an enriching community experience. The discussions are gold!',
    },
    {
      name: 'author',
      type: 'text',
      required: true,
      defaultValue: 'Sarah Chen',
    },
    {
      name: 'position',
      type: 'text',
      required: true,
      defaultValue: 'Software Architect',
    },
    {
      name: 'numberOfStars',
      type: 'number',
      defaultValue: 5,
      min: 1,
      max: 5,
    },
  ],
  interfaceName: 'TestimonialBlock',
}
