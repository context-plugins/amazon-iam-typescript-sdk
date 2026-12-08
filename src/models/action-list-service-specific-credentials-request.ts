import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListServiceSpecificCredentialsRequest = {
  /** @default "ListServiceSpecificCredentials" */
  action?: "ListServiceSpecificCredentials";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user whose service-specific credentials you want information about. If this
   * value is not specified, then the operation assumes the user whose credentials are used to call
   * the operation. This parameter allows (through its regex pattern) a string of characters
   * consisting of upper and lowercase alphanumeric characters with no spaces. You can also include
   * any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * Filters the returned results to only those for the specified Amazon Web Services service. If
   * not specified, then Amazon Web Services returns service-specific credentials for all services.
   */
  serviceName?: string;
  /**
   * A flag indicating whether to list service specific credentials for all users. This parameter
   * cannot be specified together with UserName. When true, returns all credentials associated with
   * the specified service.
   */
  allUsers?: boolean;
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker from the response
   * that you received to indicate where the next call should start.
   */
  marker?: string;
  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the
   * response. If additional items exist beyond the maximum you specify, the IsTruncated response
   * element is true.
   */
  maxItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListServiceSpecificCredentialsRequestSchema: Schema<ActionListServiceSpecificCredentialsRequest> =
  s.object<ActionListServiceSpecificCredentialsRequest>(
    {
      action: s.defaulted(s.literal("ListServiceSpecificCredentials"), "ListServiceSpecificCredentials"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      serviceName: s.optional(s.string()),
      allUsers: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        serviceName: "ServiceName",
        allUsers: "AllUsers",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
