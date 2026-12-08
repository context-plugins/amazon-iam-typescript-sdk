import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status (Unassigned or Assigned) of the devices to list. If you do not specify an
 * AssignmentStatus, the operation defaults to Any, which lists both assigned and unassigned virtual
 * MFA devices.,
 */
export const AssignmentStatus = {
  Assigned: "Assigned",
  Unassigned: "Unassigned",
  Any: "Any",
} as const;
export type AssignmentStatus = (typeof AssignmentStatus)[keyof typeof AssignmentStatus] | (string & {});

export const assignmentStatusSchema: EnumSchema<AssignmentStatus> =
  s.enumOf<AssignmentStatus>(AssignmentStatus);
