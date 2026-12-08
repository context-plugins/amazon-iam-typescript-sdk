import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetServiceLinkedRoleDeletionStatusRequest = {
  /**
   * The deletion task identifier. This identifier is returned by the DeleteServiceLinkedRole
   * operation in the format task/aws-service-role///.
   */
  deletionTaskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceLinkedRoleDeletionStatusRequestSchema: Schema<GetServiceLinkedRoleDeletionStatusRequest> =
  s.object<GetServiceLinkedRoleDeletionStatusRequest>(
    {
      deletionTaskId: s.string(),
      _keysMap: {
        deletionTaskId: "DeletionTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
