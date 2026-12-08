import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of this delegation request. See the Understanding the Request Lifecycle for an
 * explanation of how these states are transitioned.
 */
export const State = {
  Unassigned: "UNASSIGNED",
  Assigned: "ASSIGNED",
  PendingApproval: "PENDING_APPROVAL",
  Finalized: "FINALIZED",
  Accepted: "ACCEPTED",
  Rejected: "REJECTED",
  Expired: "EXPIRED",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
