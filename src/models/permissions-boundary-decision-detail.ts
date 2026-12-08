import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PermissionsBoundaryDecisionDetail = {
  /**
   * Specifies whether an action is allowed by a permissions boundary that is applied to an IAM
   * entity (user or role). A value of true means that the permissions boundary does not deny the
   * action. This means that the policy includes an Allow statement that matches the request. In
   * this case, if an identity-based policy also allows the action, the request is allowed. A value
   * of false means that either the requested action is not allowed (implicitly denied) or that the
   * action is explicitly denied by the permissions boundary. In both of these cases, the action is
   * not allowed, regardless of the identity
   */
  allowedByPermissionsBoundary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionsBoundaryDecisionDetailSchema: Schema<PermissionsBoundaryDecisionDetail> =
  s.object<PermissionsBoundaryDecisionDetail>(
    {
      allowedByPermissionsBoundary: s.optional(s.boolean()),
      _keysMap: {
        allowedByPermissionsBoundary: "AllowedByPermissionsBoundary",
      },
    },
    { additionalProperties: s.json() },
  );
