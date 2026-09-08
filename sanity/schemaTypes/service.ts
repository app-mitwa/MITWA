export const service = {
  name: "service",
  title: "Verified service",
  type: "document",
  fields: [
    { name: "name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "owner", type: "string" },
    { name: "url", type: "url" },
    { name: "nation", type: "string", options: { list: ["England", "Scotland", "Wales", "Northern Ireland"] } },
    { name: "needs", type: "array", of: [{ type: "string" }] },
    { name: "eligibility", type: "text" },
    { name: "accessModes", type: "array", of: [{ type: "string" }] },
    { name: "accessibility", type: "array", of: [{ type: "string" }] },
    { name: "languages", type: "array", of: [{ type: "string" }] },
    { name: "verification", type: "object", fields: [{ name: "method", type: "string" }, { name: "verifiedBy", type: "string" }, { name: "verifiedAt", type: "date" }, { name: "nextReviewAt", type: "date" }] },
    { name: "status", type: "string", options: { list: ["draft", "verified", "stale", "withdrawn"] } }
  ]
};
