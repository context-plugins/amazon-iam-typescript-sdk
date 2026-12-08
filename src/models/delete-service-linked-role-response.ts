import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceLinkedRoleResponse = {
  /**
   * The deletion task identifier that you can use to check the status of the deletion. This
   * identifier is returned in the format task/aws-service-role///.
   */
  deletionTaskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceLinkedRoleResponseSchema: Schema<DeleteServiceLinkedRoleResponse> =
  s.object<DeleteServiceLinkedRoleResponse>(
    {
      deletionTaskId: s.string(),
      _keysMap: {
        deletionTaskId: "DeletionTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
