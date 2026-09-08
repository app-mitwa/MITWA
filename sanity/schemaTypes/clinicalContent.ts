export const clinicalContent = {
  name: "clinicalContent",
  title: "Clinical content",
  type: "document",
  fields: [
    { name: "stableId", title: "Stable content ID", type: "slug", validation: (Rule: any) => Rule.required() },
    { name: "title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "summary", type: "text", rows: 4, validation: (Rule: any) => Rule.required() },
    { name: "body", type: "array", of: [{ type: "block" }] },
    { name: "topic", type: "string", options: { list: ["Testing", "Consent", "Prevention", "Symptoms", "Urgent help"] } },
    { name: "jurisdiction", type: "string", options: { list: ["UK", "England", "Scotland", "Wales", "Northern Ireland"] }, validation: (Rule: any) => Rule.required() },
    { name: "readingLevel", type: "string", options: { list: ["plain", "standard", "clinical"] } },
    { name: "language", type: "string", initialValue: "en-GB" },
    { name: "sources", type: "array", of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "url", type: "url" }, { name: "publisher", type: "string" }, { name: "publicationDate", type: "date" }] } },
    { name: "author", type: "string" },
    { name: "clinicalReviewer", type: "string" },
    { name: "status", type: "string", initialValue: "draft", options: { list: ["draft", "clinicalReview", "approved", "published", "reviewDue", "withdrawn", "superseded"] } },
    { name: "approval", type: "object", fields: [{ name: "status", type: "string", options: { list: ["pending", "approved", "rejected"] } }, { name: "approvedBy", type: "string" }, { name: "reviewDate", type: "date" }, { name: "nextReviewDate", type: "date" }] },
    { name: "version", type: "string" },
    { name: "changeReason", type: "text" },
    { name: "aiRetrievalEligible", type: "boolean", initialValue: false },
    { name: "urgentUpdate", type: "boolean", initialValue: false },
    { name: "publishedAt", type: "datetime" }
  ]
};
