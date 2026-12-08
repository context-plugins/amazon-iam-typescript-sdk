import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates that the role template is managed by an Amazon Web Services service. */
export const ManagedByType = {
  Service: "Service",
} as const;
export type ManagedByType = (typeof ManagedByType)[keyof typeof ManagedByType] | (string & {});

export const managedByTypeSchema: EnumSchema<ManagedByType> = s.enumOf<ManagedByType>(ManagedByType);
