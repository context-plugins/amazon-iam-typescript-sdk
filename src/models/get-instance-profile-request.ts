import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceProfileRequest = {
  /**
   * The name of the instance profile to get information about. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  instanceProfileName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceProfileRequestSchema: Schema<GetInstanceProfileRequest> =
  s.object<GetInstanceProfileRequest>(
    {
      instanceProfileName: s.string(),
      _keysMap: {
        instanceProfileName: "InstanceProfileName",
      },
    },
    { additionalProperties: s.json() },
  );
