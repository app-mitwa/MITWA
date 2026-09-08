import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "mitwa",
  title: "MITWA Clinical Content Studio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "98g4lhli",
  dataset: process.env.SANITY_STUDIO_DATASET || "development",
  plugins: [deskTool(), visionTool()],
  schema: { types: schemaTypes }
});
