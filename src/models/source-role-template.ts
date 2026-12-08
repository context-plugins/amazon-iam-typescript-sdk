import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceRoleTemplate = {
  /** The Amazon Resource Name (ARN) of the role template that the role was created from. */
  templateArn: string;
  /** The minor version of the role template that was used to create the role. */
  templateMinorVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceRoleTemplateSchema: Schema<SourceRoleTemplate> = s.object<SourceRoleTemplate>(
  {
    templateArn: s.string(),
    templateMinorVersion: s.int(),
    _keysMap: {
      templateArn: "TemplateArn",
      templateMinorVersion: "TemplateMinorVersion",
    },
  },
  { additionalProperties: s.json() },
);
