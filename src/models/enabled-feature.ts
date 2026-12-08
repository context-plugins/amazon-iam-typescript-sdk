import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnabledFeature = {
  RootCredentialsManagement: "RootCredentialsManagement",
  RootSessions: "RootSessions",
} as const;
export type EnabledFeature = (typeof EnabledFeature)[keyof typeof EnabledFeature] | (string & {});

export const enabledFeatureSchema: EnumSchema<EnabledFeature> = s.enumOf<EnabledFeature>(EnabledFeature);
