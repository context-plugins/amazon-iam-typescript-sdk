import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachRolePolicyRequestSchema,
  type ActionAttachRolePolicyRequest,
} from "../models/action-attach-role-policy-request.js";
import {
  actionDeleteRolePolicyRequestSchema,
  type ActionDeleteRolePolicyRequest,
} from "../models/action-delete-role-policy-request.js";
import {
  actionDetachRolePolicyRequestSchema,
  type ActionDetachRolePolicyRequest,
} from "../models/action-detach-role-policy-request.js";
import {
  actionGetRolePolicyRequestSchema,
  type ActionGetRolePolicyRequest,
} from "../models/action-get-role-policy-request.js";
import {
  actionListRolePoliciesRequestSchema,
  type ActionListRolePoliciesRequest,
} from "../models/action-list-role-policies-request.js";
import {
  actionPutRolePolicyRequestSchema,
  type ActionPutRolePolicyRequest,
} from "../models/action-put-role-policy-request.js";
import type { Servers } from "../servers.js";

export class RolePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Role Policy
   *
   * @remarks
   * Attaches the specified managed policy to the specified IAM role. When you attach a managed
   * policy to a role, the managed policy becomes part of the role's permission (access) policy. You
   * cannot use a managed policy as the role's trust policy. The role's trust policy is created at
   * the same time as the role, using CreateRole . You can update a role's trust policy using
   * UpdateAssumerolePolicy . Use this operation to attach a managed policy to a role. To embed an
   * inline policy in a role, use PutRolePolicy . For more information about policies, see Managed
   * policies and inline policies in the IAM User Guide. As a best practice, you can validate your
   * IAM policies. To learn more, see Validating IAM policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link RolePolicy.AttachRolePolicy2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachRolePolicy2(
    request: RolePolicy.AttachRolePolicy2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, RolePolicy.AttachRolePolicy2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachRolePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachRolePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: RolePolicy.AttachRolePolicy2Error,
      },
      options,
    );
  }

  /**
   * Delete Role Policy
   *
   * @remarks
   * Deletes the specified inline policy that is embedded in the specified IAM role. A role can also
   * have managed policies attached to it. To detach a managed policy from a role, use
   * DetachRolePolicy. For more information about policies, refer to Managed policies and inline
   * policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link RolePolicy.DeleteRolePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRolePolicy(
    request: RolePolicy.DeleteRolePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RolePolicy.DeleteRolePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRolePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRolePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: RolePolicy.DeleteRolePolicyError,
      },
      options,
    );
  }

  /**
   * Detach Role Policy
   *
   * @remarks
   * Removes the specified managed policy from the specified role. A role can also have inline
   * policies embedded with it. To delete an inline policy, use DeleteRolePolicy. For information
   * about policies, see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link RolePolicy.DetachRolePolicy2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachRolePolicy2(
    request: RolePolicy.DetachRolePolicy2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, RolePolicy.DetachRolePolicy2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachRolePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachRolePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: RolePolicy.DetachRolePolicy2Error,
      },
      options,
    );
  }

  /**
   * Get Role Policy
   *
   * @remarks
   * Retrieves the specified inline policy document that is embedded with the specified IAM role.
   * Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL
   * decoding method to convert the policy back to plain JSON text. For example, if you use Java,
   * you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other
   * languages and SDKs provide similar functionality, and some SDKs do this decoding automatically.
   * An IAM role can also have managed policies attached to it. To retrieve a managed policy
   * document that is attached to a role, use GetPolicy to determine the policy's default version,
   * then use GetPolicyVersion to retrieve the policy document. For more information about policies,
   * see Managed policies and inline policies in the IAM User Guide. For more information about
   * roles, see IAM roles in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link RolePolicy.GetRolePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRolePolicy(
    request: RolePolicy.GetRolePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RolePolicy.GetRolePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetRolePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetRolePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: RolePolicy.GetRolePolicyError,
      },
      options,
    );
  }

  /**
   * List Role Policies
   *
   * @remarks
   * Lists the names of the inline policies that are embedded in the specified IAM role. An IAM role
   * can also have managed policies attached to it. To list the managed policies that are attached
   * to a role, use ListAttachedRolePolicies. For more information about policies, see Managed
   * policies and inline policies in the IAM User Guide. You can paginate the results using the
   * MaxItems and Marker parameters. If there are no inline policies embedded with the specified
   * role, the operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link RolePolicy.ListRolePoliciesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRolePolicies(
    request: RolePolicy.ListRolePoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RolePolicy.ListRolePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListRolePolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListRolePoliciesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: RolePolicy.ListRolePoliciesError,
      },
      options,
    );
  }

  /**
   * Put Role Policy
   *
   * @remarks
   * Adds or updates an inline policy document that is embedded in the specified IAM role. When you
   * embed an inline policy in a role, the inline policy is used as part of the role's access
   * (permissions) policy. The role's trust policy is created at the same time as the role, using
   * CreateRole . You can update a role's trust policy using UpdateAssumeRolePolicy . For more
   * information about roles, see IAM roles in the IAM User Guide. A role can also have a managed
   * policy attached to it. To attach a managed policy to a role, use AttachRolePolicy . To create a
   * new managed policy, use CreatePolicy . For information about policies, see Managed policies and
   * inline policies in the IAM User Guide. For information about the maximum number of inline
   * policies that you can embed with a role, see IAM and STS quotas in the IAM User Guide. Because
   * policy documents can be large, you should use POST rather than GET when calling PutRolePolicy.
   * For general information about using the Query API with IAM, see Making query requests in the
   * IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link RolePolicy.PutRolePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRolePolicy(
    request: RolePolicy.PutRolePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RolePolicy.PutRolePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutRolePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutRolePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: RolePolicy.PutRolePolicyError,
      },
      options,
    );
  }
}

export namespace RolePolicy {
  export type AttachRolePolicy2Request = {
    body2: ActionAttachRolePolicyRequest;
  };

  export class AttachRolePolicy2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachRolePolicy2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRolePolicyRequestParams = {
    body2: ActionDeleteRolePolicyRequest;
  };

  export class DeleteRolePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRolePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetachRolePolicy2Request = {
    body2: ActionDetachRolePolicyRequest;
  };

  export class DetachRolePolicy2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachRolePolicy2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetRolePolicyRequestParams = {
    body2: ActionGetRolePolicyRequest;
  };

  export class GetRolePolicyError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRolePolicyError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListRolePoliciesRequestParams = {
    body2: ActionListRolePoliciesRequest;
  };

  export class ListRolePoliciesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRolePoliciesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRolePolicyRequestParams = {
    body2: ActionPutRolePolicyRequest;
  };

  export class PutRolePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRolePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
