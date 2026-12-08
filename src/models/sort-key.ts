import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The key that is used to sort the results. If you choose the namespace key, the results are
 * returned in alphabetical order. If you choose the time key, the results are sorted numerically by
 * the date and time.
 */
export const SortKey = {
  ServiceNamespaceAscending: "SERVICE_NAMESPACE_ASCENDING",
  ServiceNamespaceDescending: "SERVICE_NAMESPACE_DESCENDING",
  LastAuthenticatedTimeAscending: "LAST_AUTHENTICATED_TIME_ASCENDING",
  LastAuthenticatedTimeDescending: "LAST_AUTHENTICATED_TIME_DESCENDING",
} as const;
export type SortKey = (typeof SortKey)[keyof typeof SortKey] | (string & {});

export const sortKeySchema: EnumSchema<SortKey> = s.enumOf<SortKey>(SortKey);
