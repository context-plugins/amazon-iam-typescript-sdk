import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetRoleTemplateVersionRequest = {
  /** @default "GetRoleTemplateVersion" */
  action?: "GetRoleTemplateVersion";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the role template whose version you want to retrieve. For
   * more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services
   * General Reference.
   */
  templateArn: string;
  /**
   * The minor version of the role template to retrieve. If you do not specify a minor version, the
   * service returns the template's default minor version.
   */
  minorVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetRoleTemplateVersionRequestSchema: Schema<ActionGetRoleTemplateVersionRequest> =
  s.object<ActionGetRoleTemplateVersionRequest>(
    {
      action: s.defaulted(s.literal("GetRoleTemplateVersion"), "GetRoleTemplateVersion"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      templateArn: s.string(),
      minorVersion: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        templateArn: "TemplateArn",
        minorVersion: "MinorVersion",
      },
    },
    { additionalProperties: s.json() },
  );
