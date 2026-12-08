import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateInstanceProfileRequest = {
  /** @default "CreateInstanceProfile" */
  action?: "CreateInstanceProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the instance profile to create. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  instanceProfileName: string;
  /**
   * The path to the instance profile. For more information about paths, see IAM Identifiers in the
   * IAM User Guide. This parameter is optional. If it is not included, it defaults to a slash (/).
   * This parameter allows (through its regex pattern) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In
   * addition, it can contain any ASCII character from the ! (\u0021) through the DEL character
   * (\u007F), including most punctuation characters, digits, and upper and lowercased letters.
   */
  path?: string;
  /**
   * A list of tags that you want to attach to the newly created IAM instance profile. Each tag
   * consists of a key name and an associated value. For more information about tagging, see Tagging
   * IAM resources in the IAM User Guide. If any one of the tags is invalid or if you exceed the
   * allowed maximum number of tags, then the entire request fails and the resource is not created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateInstanceProfileRequestSchema: Schema<ActionCreateInstanceProfileRequest> =
  s.object<ActionCreateInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("CreateInstanceProfile"), "CreateInstanceProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      instanceProfileName: s.string(),
      path: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceProfileName: "InstanceProfileName",
        path: "Path",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
