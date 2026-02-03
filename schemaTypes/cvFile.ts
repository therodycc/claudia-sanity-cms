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
      validation: (Rule: any) =>
        Rule.required().error('Debes subir el archivo PDF del CV'),
    }
  ],
}
