export default {
    name: "roadmapItem",
    title: "Roadmap Item",
    type: "document",
    fields: [
      { name: "title", title: "Title", type: "string" },
      {
        name: "status",
        title: "Status",
        type: "string",
        options: {
          list: [
            { title: "Next", value: "next" },
            { title: "Planned", value: "planned" },
            { title: "Completed", value: "completed" },
          ],
        },
      },
    ],
  };
  