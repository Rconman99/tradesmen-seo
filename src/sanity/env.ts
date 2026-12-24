export const apiVersion = "2024-07-11";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "not-configured";

// The placeholder is a well-formed ID, so test for it by name: a build without
// Sanity settings then gets an empty blog instead of failing.
export const isSanityConfigured =
  projectId !== "not-configured" && /^[a-z0-9-]+$/.test(projectId);
