export default {
  name: 'experiment',
  title: 'Experiment',
  type: 'document',
  fields: [
    {name: 'title', title: 'Title', type: 'string'},
    {name: 'description', title: 'Description', type: 'text'},
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'In Progress', value: 'In Progress'},
          {title: 'Completed', value: 'Completed'},
          {title: 'Paused', value: 'Paused'},
        ],
      },
    },
    {
      name: 'tech',
      title: 'Technologies',
      type: 'array',
      of: [{type: 'string'}],
    },
  ],
}
