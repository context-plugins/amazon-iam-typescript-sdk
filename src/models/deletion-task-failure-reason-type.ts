import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleUsageTypeSchema, type RoleUsageType } from "./role-usage-type.js";

export type DeletionTaskFailureReasonType = {
  /** A short description of the reason that the service-linked role deletion failed. */
  reason?: string;
  /**
   * A list of objects that contains details about the service-linked role deletion failure, if that
   * information is returned by the service. If the service-linked role has active sessions or if
   * any resources that were used by the role have not been deleted from the linked service, the
   * role can't be deleted. This parameter includes a list of the resources that are associated with
   * the role and the Region in which the resources are being used.
   */
  roleUsageList?: RoleUsageType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletionTaskFailureReasonTypeSchema: Schema<DeletionTaskFailureReasonType> =
  s.object<DeletionTaskFailureReasonType>(
    {
      reason: s.optional(s.string()),
      roleUsageList: s.optional(s.array(s.lazy(() => roleUsageTypeSchema))),
      _keysMap: {
        reason: "Reason",
        roleUsageList: "RoleUsageList",
      },
    },
    { additionalProperties: s.json() },
  );
