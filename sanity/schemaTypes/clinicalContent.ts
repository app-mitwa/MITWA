import { defineArrayMember, defineField, defineType } from "sanity";

export const clinicalContent = defineType({
  name: "clinicalContent",
  title: "Clinical content",
  type: "document",
  fields: [
    defineField({ name: "stableId", title: "Stable content ID", type: "slug", validation: (rule) => rule.required() }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "summary", type: "text", rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: "body", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "topic", type: "string", options: { list: ["Body literacy", "Periods", "Identity", "Relationships", "Testing", "Consent", "Prevention", "Symptoms", "Urgent help"] }, validation: (rule) => rule.required() }),
    defineField({ name: "jurisdiction", type: "string", initialValue: "India", options: { list: ["India", "UK", "England", "Scotland", "Wales", "Northern Ireland"] }, validation: (rule) => rule.required() }),
    defineField({ name: "readingLevel", type: "string", options: { list: ["plain", "standard", "clinical"] }, initialValue: "plain" }),
    defineField({ name: "language", type: "string", initialValue: "en-IN", options: { list: ["en-IN", "hi-IN", "en-GB"] }, validation: (rule) => rule.required() }),
    defineField({
      name: "guidelineBodies",
      title: "Clinical guideline bodies",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: ["MoHFW", "NHM", "NACO", "ICMR", "WHO", "UNICEF", "BHIVA", "BASHH"] },

      validation: (rule) => rule.required().min(1)
    }),
    defineField({
      name: "sources",
      type: "array",
      of: [defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "url", type: "url", validation: (rule) => rule.required().uri({ scheme: ["https"] }) }),
          defineField({ name: "publisher", type: "string", options: { list: ["MoHFW", "NHM", "NACO", "ICMR", "WHO", "UNICEF", "BHIVA", "BASHH", "NHS", "NICE", "Other"] }, validation: (rule) => rule.required() }),
          defineField({ name: "publicationDate", type: "date" })
        ]
      })],
      validation: (rule) => rule.required().min(1)
    }),
    defineField({ name: "author", type: "string", initialValue: "Dr Aman Sharma", validation: (rule) => rule.required() }),
    defineField({ name: "clinicalReviewer", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "status", type: "string", initialValue: "draft", options: { list: ["draft", "clinicalReview", "approved", "published", "reviewDue", "withdrawn", "superseded"], layout: "radio" }, validation: (rule) => rule.required() }),
    defineField({
      name: "approval",
      type: "object",
      fields: [
        defineField({ name: "status", type: "string", initialValue: "pending", options: { list: ["pending", "approved", "rejected"], layout: "radio" }, validation: (rule) => rule.required() }),
        defineField({ name: "approvedBy", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "reviewerCredentials", type: "string" }),
        defineField({ name: "reviewDate", type: "date", validation: (rule) => rule.required() }),
        defineField({ name: "nextReviewDate", type: "date", validation: (rule) => rule.required() })
      ],
      validation: (rule) => rule.required()
    }),
    defineField({ name: "version", type: "string", initialValue: "1.0", validation: (rule) => rule.required() }),
    defineField({ name: "changeReason", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "aiRetrievalEligible", type: "boolean", initialValue: false }),
    defineField({ name: "urgentUpdate", type: "boolean", initialValue: false }),
    defineField({ name: "publishedAt", type: "datetime" })
  ]
});
