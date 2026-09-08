export const evidence = {
  name: "evidence",
  title: "Evidence record",
  type: "document",
  fields: [
    { name: "claim", type: "text", validation: (Rule: any) => Rule.required() },
    { name: "sourceUrl", type: "url", validation: (Rule: any) => Rule.required() },
    { name: "owner", type: "string" },
    { name: "jurisdiction", type: "string" },
    { name: "approvedBy", type: "string" },
    { name: "reviewDate", type: "date" },
    { name: "nextReviewDate", type: "date" },
    { name: "status", type: "string", options: { list: ["draft", "approved", "expired", "withdrawn"] } }
  ]
};
