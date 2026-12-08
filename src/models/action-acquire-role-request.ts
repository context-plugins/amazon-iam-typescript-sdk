import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replacementValueEntrySchema, type ReplacementValueEntry } from "./replacement-value-entry.js";

export type ActionAcquireRoleRequest = {
  /** @default "AcquireRole" */
  action?: "AcquireRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the role template to create the role from. For more
   * information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General
   * Reference.
   */
  templateArn: string;
  /**
   * The minor version of the role template to use. If you do not specify a minor version, the
   * service uses the template's default minor version.
   */
  templateMinorVersion?: number;
  /**
   * A map of values to substitute for the parameters that are defined in the role template version.
   * Each key is a parameter name from the template, and each value is a structure that contains the
   * replacement values for that parameter.
   */
  replacementValues?: Record<string, ReplacementValueEntry>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAcquireRoleRequestSchema: Schema<ActionAcquireRoleRequest> =
  s.object<ActionAcquireRoleRequest>(
    {
      action: s.defaulted(s.literal("AcquireRole"), "AcquireRole"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      templateArn: s.string(),
      templateMinorVersion: s.optional(s.int()),
      replacementValues: s.optional(
        s.record(
          s.string(),
          s.lazy(() => replacementValueEntrySchema),
        ),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        templateArn: "TemplateArn",
        templateMinorVersion: "TemplateMinorVersion",
        replacementValues: "ReplacementValues",
      },
    },
    { additionalProperties: s.json() },
  );
