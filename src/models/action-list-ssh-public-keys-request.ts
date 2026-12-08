import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListSshPublicKeysRequest = {
  /** @default "ListSSHPublicKeys" */
  action?: "ListSSHPublicKeys";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user to list SSH public keys for. If none is specified, the UserName field
   * is determined implicitly based on the Amazon Web Services access key used to sign the request.
   * This parameter allows (through its regex pattern) a string of characters consisting of upper
   * and lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  userName?: string;
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker element in the
   * response that you received to indicate where the next call should start.
   */
  marker?: string;
  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the
   * response. If additional items exist beyond the maximum you specify, the IsTruncated response
   * element is true. If you do not include this parameter, the number of items defaults to 100.
   * Note that IAM might return fewer results, even when there are more results available. In that
   * case, the IsTruncated response element returns true, and Marker contains a value to include in
   * the subsequent call that tells the service where to continue from.
   */
  maxItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListSshPublicKeysRequestSchema: Schema<ActionListSshPublicKeysRequest> =
  s.object<ActionListSshPublicKeysRequest>(
    {
      action: s.defaulted(s.literal("ListSSHPublicKeys"), "ListSSHPublicKeys"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
