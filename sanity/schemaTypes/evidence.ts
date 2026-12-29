import { defineField, defineType } from "sanity";

export const evidence = defineType({
  name: "evidence",
  title: "Evidence record",
  type: "document",
  fields: [
    defineField({ name: "claim", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "guidelineBody", type: "string", options: { list: ["MoHFW", "NHM", "NACO", "ICMR", "WHO", "UNICEF", "BHIVA", "BASHH", "NHS", "NICE", "Other"] }, validation: (rule) => rule.required() }),
    defineField({ name: "sourceTitle", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "sourceUrl", type: "url", validation: (rule) => rule.required().uri({ scheme: ["https"] }) }),
    defineField({ name: "owner", type: "string", initialValue: "Dr Aman Sharma", validation: (rule) => rule.required() }),
    defineField({ name: "jurisdiction", type: "string", initialValue: "India", options: { list: ["India", "UK", "England", "Scotland", "Wales", "Northern Ireland"] }, validation: (rule) => rule.required() }),
    defineField({ name: "approvedBy", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "reviewerCredentials", type: "string" }),
    defineField({ name: "reviewDate", type: "date", validation: (rule) => rule.required() }),
    defineField({ name: "nextReviewDate", type: "date", validation: (rule) => rule.required() }),
    defineField({ name: "status", type: "string", initialValue: "draft", options: { list: ["draft", "approved", "expired", "withdrawn"], layout: "radio" }, validation: (rule) => rule.required() })
  ]
});
