import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyDescriptorTypeSchema, type PolicyDescriptorType } from "./policy-descriptor-type.js";

export type AssumeRootRequest = {
  /** The member account principal ARN or account ID. */
  targetPrincipal: string;
  taskPolicyArn: PolicyDescriptorType;
  /**
   * The duration, in seconds, of the privileged session. The value can range from 0 seconds up to
   * the maximum session duration of 900 seconds (15 minutes). If you specify a value higher than
   * this setting, the operation fails. By default, the value is set to 900 seconds.
   */
  durationSeconds?: number;
  minimumSessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeRootRequestSchema: Schema<AssumeRootRequest> = s.object<AssumeRootRequest>(
  {
    targetPrincipal: s.string(),
    taskPolicyArn: policyDescriptorTypeSchema,
    durationSeconds: s.optional(s.int()),
    minimumSessionTokenSize: s.optional(s.int()),
    _keysMap: {
      targetPrincipal: "TargetPrincipal",
      taskPolicyArn: "TaskPolicyArn",
      durationSeconds: "DurationSeconds",
      minimumSessionTokenSize: "MinimumSessionTokenSize",
    },
  },
  { additionalProperties: s.json() },
);
