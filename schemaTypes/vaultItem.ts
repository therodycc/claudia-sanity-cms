export default {
  name: 'vaultItem',
  title: 'Vault Item',
  type: 'document',
  fields: [
    {
      name: 'years',
      title: 'Years',
      type: 'string',
      description: 'Ej: 2022 — Present',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'company',
      title: 'Company',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Controls timeline order',
    },
  ],
}
