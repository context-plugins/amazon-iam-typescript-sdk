import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegationPermissionSchema, type DelegationPermission } from "./delegation-permission.js";
import { stateSchema, type State } from "./state.js";

export type DelegationRequest = {
  /** The unique identifier for the delegation request. */
  delegationRequestId?: string;
  /** Amazon Web Services account ID of the owner of the delegation request. */
  ownerAccountId?: string;
  /**
   * Description of the delegation request. This is a message that is provided by the Amazon Web
   * Services partner that filed the delegation request.
   */
  description?: string;
  /**
   * A custom message that is added to the delegation request by the partner. This element is
   * different from the Description element such that this is a request specific message injected by
   * the partner. The Description is typically a generic explanation of what the delegation request
   * is targeted to do.
   */
  requestMessage?: string;
  permissions?: DelegationPermission;
  /** JSON content of the associated permission policy of this delegation request. */
  permissionPolicy?: string;
  /**
   * If the PermissionPolicy includes role creation permissions, this element will include the list
   * of permissions boundary policies associated with the role creation. See Permissions boundaries
   * for IAM entities for more details about IAM permission boundaries.
   */
  rolePermissionRestrictionArns?: string[];
  /** ARN of the owner of this delegation request. */
  ownerId?: string;
  approverId?: string;
  /**
   * The state of this delegation request. See the Understanding the Request Lifecycle for an
   * explanation of how these states are transitioned.
   */
  state?: State;
  /**
   * The expiry time of this delegation request See the Understanding the Request Lifecycle for
   * details on the life time of a delegation request at each state.
   */
  expirationTime?: Date;
  /**
   * Identity of the requestor of this delegation request. This will be an Amazon Web Services
   * account ID.
   */
  requestorId?: string;
  /** A friendly name of the requestor. */
  requestorName?: string;
  /** Creation date (timestamp) of this delegation request. */
  createDate?: Date;
  /** The life-time of the requested session credential. */
  sessionDuration?: number;
  /**
   * A URL to be redirected to once the delegation request is approved. Partners provide this URL
   * when creating the delegation request.
   */
  redirectUrl?: string;
  /**
   * Notes added to this delegation request, if this request was updated via the
   * UpdateDelegationRequest API.
   */
  notes?: string;
  /**
   * Reasons for rejecting this delegation request, if this request was rejected. See also
   * RejectDelegationRequest API documentation.
   */
  rejectionReason?: string;
  /**
   * A flag indicating whether the SendDelegationToken must be called by the owner of this
   * delegation request. This is set by the requesting partner.
   */
  onlySendByOwner?: boolean;
  /** Last updated timestamp of the request. */
  updatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegationRequestSchema: Schema<DelegationRequest> = s.object<DelegationRequest>(
  {
    delegationRequestId: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    description: s.optional(s.string()),
    requestMessage: s.optional(s.string()),
    permissions: s.optional(s.lazy(() => delegationPermissionSchema)),
    permissionPolicy: s.optional(s.string()),
    rolePermissionRestrictionArns: s.optional(s.array(s.string())),
    ownerId: s.optional(s.string()),
    approverId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    expirationTime: s.optional(s.dateTime()),
    requestorId: s.optional(s.string()),
    requestorName: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    sessionDuration: s.optional(s.int()),
    redirectUrl: s.optional(s.string()),
    notes: s.optional(s.string()),
    rejectionReason: s.optional(s.string()),
    onlySendByOwner: s.optional(s.boolean()),
    updatedTime: s.optional(s.dateTime()),
    _keysMap: {
      delegationRequestId: "DelegationRequestId",
      ownerAccountId: "OwnerAccountId",
      description: "Description",
      requestMessage: "RequestMessage",
      permissions: "Permissions",
      permissionPolicy: "PermissionPolicy",
      rolePermissionRestrictionArns: "RolePermissionRestrictionArns",
      ownerId: "OwnerId",
      approverId: "ApproverId",
      state: "State",
      expirationTime: "ExpirationTime",
      requestorId: "RequestorId",
      requestorName: "RequestorName",
      createDate: "CreateDate",
      sessionDuration: "SessionDuration",
      redirectUrl: "RedirectUrl",
      notes: "Notes",
      rejectionReason: "RejectionReason",
      onlySendByOwner: "OnlySendByOwner",
      updatedTime: "UpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);
