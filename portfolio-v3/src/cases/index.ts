/* Every project with a full case study, by its slug in content.ts. */
import type { CaseStudy } from "./types";
import { ume } from "./ume";
import { danika } from "./danika";

export const cases: Record<string, CaseStudy> = Object.fromEntries([ume, danika].map((c) => [c.slug, c]));
