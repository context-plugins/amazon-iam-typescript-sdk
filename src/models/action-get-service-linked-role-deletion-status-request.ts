import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetServiceLinkedRoleDeletionStatusRequest = {
  /** @default "GetServiceLinkedRoleDeletionStatus" */
  action?: "GetServiceLinkedRoleDeletionStatus";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The deletion task identifier. This identifier is returned by the DeleteServiceLinkedRole
   * operation in the format task/aws-service-role///.
   */
  deletionTaskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetServiceLinkedRoleDeletionStatusRequestSchema: Schema<ActionGetServiceLinkedRoleDeletionStatusRequest> =
  s.object<ActionGetServiceLinkedRoleDeletionStatusRequest>(
    {
      action: s.defaulted(
        s.literal("GetServiceLinkedRoleDeletionStatus"),
        "GetServiceLinkedRoleDeletionStatus",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      deletionTaskId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        deletionTaskId: "DeletionTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
