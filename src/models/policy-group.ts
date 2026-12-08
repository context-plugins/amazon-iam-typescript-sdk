import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyGroup = {
  /** The name (friendly name, not ARN) identifying the group. */
  groupName?: string;
  /**
   * The stable and unique string identifying the group. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGroupSchema: Schema<PolicyGroup> = s.object<PolicyGroup>(
  {
    groupName: s.optional(s.string()),
    groupId: s.optional(s.string()),
    _keysMap: {
      groupName: "GroupName",
      groupId: "GroupId",
    },
  },
  { additionalProperties: s.json() },
);
