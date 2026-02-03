export default {
  name: 'cv',
  title: 'Currículum',
  type: 'document',
  fields: [
    {
      name: 'cvFile',
      title: 'Currículum (PDF)',
      type: 'file',
      options: {
        accept: '.pdf',
      },
    },
  ],
}
