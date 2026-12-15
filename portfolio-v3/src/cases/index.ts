/* Every project with a full case study, by its slug in content.ts. */
import type { CaseStudy } from "./types";
import { ume } from "./ume";
import { danika } from "./danika";
import { suoh } from "./suoh";
import { nieruchomosci } from "./nieruchomosci";
import { redPanda } from "./red-panda";

export const cases: Record<string, CaseStudy> = Object.fromEntries([suoh, ume, danika, nieruchomosci, redPanda].map((c) => [c.slug, c]));
