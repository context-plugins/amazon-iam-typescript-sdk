import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRoleTemplateVersionRequest = {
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

export const getRoleTemplateVersionRequestSchema: Schema<GetRoleTemplateVersionRequest> =
  s.object<GetRoleTemplateVersionRequest>(
    {
      templateArn: s.string(),
      minorVersion: s.optional(s.int()),
      _keysMap: {
        templateArn: "TemplateArn",
        minorVersion: "MinorVersion",
      },
    },
    { additionalProperties: s.json() },
  );
