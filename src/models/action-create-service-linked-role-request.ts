import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateServiceLinkedRoleRequest = {
  /** @default "CreateServiceLinkedRole" */
  action?: "CreateServiceLinkedRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The service principal for the Amazon Web Services service to which this role is attached. You
   * use a string similar to a URL but without the http:// in front. For example:
   * elasticbeanstalk.amazonaws.com. Service principals are unique and case-sensitive. To find the
   * exact service principal for your service-linked role, see Amazon Web Services services that
   * work with IAM in the IAM User Guide. Look for the services that have Yes in the Service-Linked
   * Role column. Choose the Yes link to view the service-linked role documentation for that
   * service.
   */
  awsServiceName: string;
  /** The description of the role. */
  description?: string;
  /**
   * A string that you provide, which is combined with the service-provided prefix to form the
   * complete role name. If you make multiple requests for the same service, then you must supply a
   * different CustomSuffix for each request. Otherwise the request fails with a duplicate role name
   * error. For example, you could add -1 or -debug to the suffix. Some services do not support the
   * CustomSuffix parameter. If you provide an optional suffix and the operation fails, try the
   * operation again without the suffix.
   */
  customSuffix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateServiceLinkedRoleRequestSchema: Schema<ActionCreateServiceLinkedRoleRequest> =
  s.object<ActionCreateServiceLinkedRoleRequest>(
    {
      action: s.defaulted(s.literal("CreateServiceLinkedRole"), "CreateServiceLinkedRole"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      awsServiceName: s.string(),
      description: s.optional(s.string()),
      customSuffix: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        awsServiceName: "AWSServiceName",
        description: "Description",
        customSuffix: "CustomSuffix",
      },
    },
    { additionalProperties: s.json() },
  );
