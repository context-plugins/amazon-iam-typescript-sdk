import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyVersionSchema, type PolicyVersion } from "./policy-version.js";

export type CreatePolicyVersionResponse = {
  policyVersion?: PolicyVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPolicyVersionResponseSchema: Schema<CreatePolicyVersionResponse> =
  s.object<CreatePolicyVersionResponse>(
    {
      policyVersion: s.optional(s.lazy(() => policyVersionSchema)),
      _keysMap: {
        policyVersion: "PolicyVersion",
      },
    },
    { additionalProperties: s.json() },
  );
