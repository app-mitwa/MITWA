import { defineArrayMember, defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Verified service",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "owner", type: "string", initialValue: "Aman Sharma", validation: (rule) => rule.required() }),
    defineField({ name: "url", type: "url", validation: (rule) => rule.required().uri({ scheme: ["https"] }) }),
    defineField({ name: "nation", type: "string", initialValue: "India", options: { list: ["India", "England", "Scotland", "Wales", "Northern Ireland"] }, validation: (rule) => rule.required() }),
    defineField({ name: "needs", type: "array", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.required().min(1) }),
    defineField({ name: "eligibility", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "accessModes", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "accessibility", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "languages", type: "array", of: [defineArrayMember({ type: "string" })], initialValue: ["English"] }),
    defineField({
      name: "verification",
      type: "object",
      fields: [
        defineField({ name: "method", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "verifiedBy", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "verifiedAt", type: "date", validation: (rule) => rule.required() }),
        defineField({ name: "nextReviewAt", type: "date", validation: (rule) => rule.required() })
      ],
      validation: (rule) => rule.required()
    }),
    defineField({ name: "status", type: "string", initialValue: "draft", options: { list: ["draft", "verified", "stale", "withdrawn"], layout: "radio" }, validation: (rule) => rule.required() })
  ]
});
