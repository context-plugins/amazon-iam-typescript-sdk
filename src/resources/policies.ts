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
  actionAttachUserPolicyRequestSchema,
  type ActionAttachUserPolicyRequest,
} from "../models/action-attach-user-policy-request.js";
import {
  actionCreatePolicyRequestSchema,
  type ActionCreatePolicyRequest,
} from "../models/action-create-policy-request.js";
import {
  actionDeletePolicyRequestSchema,
  type ActionDeletePolicyRequest,
} from "../models/action-delete-policy-request.js";
import {
  actionDetachRolePolicyRequestSchema,
  type ActionDetachRolePolicyRequest,
} from "../models/action-detach-role-policy-request.js";
import {
  actionDetachUserPolicyRequestSchema,
  type ActionDetachUserPolicyRequest,
} from "../models/action-detach-user-policy-request.js";
import {
  actionGetPolicyRequestSchema,
  type ActionGetPolicyRequest,
} from "../models/action-get-policy-request.js";
import {
  actionListPoliciesRequestSchema,
  type ActionListPoliciesRequest,
} from "../models/action-list-policies-request.js";
import {
  actionTagPolicyRequestSchema,
  type ActionTagPolicyRequest,
} from "../models/action-tag-policy-request.js";
import {
  actionUntagPolicyRequestSchema,
  type ActionUntagPolicyRequest,
} from "../models/action-untag-policy-request.js";
import type { Servers } from "../servers.js";

export class Policies {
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
   * @throws {@link Policies.AttachRolePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachRolePolicy(
    request: Policies.AttachRolePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.AttachRolePolicyError> {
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
        errorFactory: Policies.AttachRolePolicyError,
      },
      options,
    );
  }

  /**
   * Attach User Policy
   *
   * @remarks
   * Attaches the specified managed policy to the specified user. You use this operation to attach a
   * managed policy to a user. To embed an inline policy in a user, use PutUserPolicy . As a best
   * practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the
   * IAM User Guide. For more information about policies, see Managed policies and inline policies
   * in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policies.AttachUserPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachUserPolicy(
    request: Policies.AttachUserPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.AttachUserPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachUserPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachUserPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.AttachUserPolicyError,
      },
      options,
    );
  }

  /**
   * Create Policy
   *
   * @remarks
   * Creates a new managed policy for your Amazon Web Services account. This operation creates a
   * policy version with a version identifier of v1 and sets v1 as the policy's default version. For
   * more information about policy versions, see Versioning for managed policies in the IAM User
   * Guide. As a best practice, you can validate your IAM policies. To learn more, see Validating
   * IAM policies in the IAM User Guide. For more information about managed policies in general, see
   * Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policies.CreatePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicy(
    request: Policies.CreatePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.CreatePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreatePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreatePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.CreatePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Policy
   *
   * @remarks
   * Deletes the specified managed policy. Before you can delete a managed policy, you must first
   * detach the policy from all users, groups, and roles that it is attached to. In addition, you
   * must delete all the policy's versions. The following steps describe the process for deleting a
   * managed policy: Detach the policy from all users, groups, and roles that the policy is attached
   * to, using DetachUserPolicy, DetachGroupPolicy, or DetachRolePolicy. To list all the users,
   * groups, and roles that a policy is attached to, use ListEntitiesForPolicy. Delete all versions
   * of the policy using DeletePolicyVersion. To list the policy's versions, use ListPolicyVersions.
   * You cannot use DeletePolicyVersion to delete the version that is marked as the default version.
   * You delete the policy's default version in the next step of the process. Delete the policy
   * (this automatically deletes the policy's default version) using this operation. For information
   * about managed policies, see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policies.DeletePolicyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicy(
    request: Policies.DeletePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.DeletePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeletePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeletePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.DeletePolicyError,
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
   * @throws {@link Policies.DetachRolePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachRolePolicy(
    request: Policies.DetachRolePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.DetachRolePolicyError> {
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
        errorFactory: Policies.DetachRolePolicyError,
      },
      options,
    );
  }

  /**
   * Detach User Policy
   *
   * @remarks
   * Removes the specified managed policy from the specified user. A user can also have inline
   * policies embedded with it. To delete an inline policy, use DeleteUserPolicy. For information
   * about policies, see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policies.DetachUserPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachUserPolicy(
    request: Policies.DetachUserPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.DetachUserPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachUserPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachUserPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.DetachUserPolicyError,
      },
      options,
    );
  }

  /**
   * Get Policy
   *
   * @remarks
   * Retrieves information about the specified managed policy, including the policy's default
   * version and the total number of IAM users, groups, and roles to which the policy is attached.
   * To retrieve the list of the specific users, groups, and roles that the policy is attached to,
   * use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the
   * actual policy document for a specific version of the policy, use GetPolicyVersion. This
   * operation retrieves information about managed policies. To retrieve information about an inline
   * policy that is embedded with an IAM user, group, or role, use GetUserPolicy, GetGroupPolicy, or
   * GetRolePolicy. For more information about policies, see Managed policies and inline policies in
   * the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policies.GetPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicy(
    request: Policies.GetPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.GetPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.GetPolicyError,
      },
      options,
    );
  }

  /**
   * List Policies
   *
   * @remarks
   * Lists all the managed policies that are available in your Amazon Web Services account,
   * including your own customer-defined managed policies and all Amazon Web Services managed
   * policies. You can filter the list of policies that is returned using the optional OnlyAttached,
   * Scope, and PathPrefix parameters. For example, to list only the customer managed policies in
   * your Amazon Web Services account, set Scope to Local. To list only Amazon Web Services managed
   * policies, set Scope to AWS. You can paginate the results using the MaxItems and Marker
   * parameters. For more information about managed policies, see Managed policies and inline
   * policies in the IAM User Guide. IAM resource-listing operations return a subset of the
   * available attributes for the resource. For example, this operation does not return tags, even
   * though they are an attribute of the returned object. To view all of the information for a
   * customer manged policy, see GetPolicy.
   *
   * @returns Success
   *
   * @throws {@link Policies.ListPoliciesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicies(
    request: Policies.ListPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.ListPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListPoliciesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.ListPoliciesError,
      },
      options,
    );
  }

  /**
   * Tag Policy
   *
   * @remarks
   * Adds one or more tags to an IAM customer managed policy. If a tag with the same key name
   * already exists, then that tag is overwritten with the new value. A tag consists of a key name
   * and an associated value. By assigning tags to your resources, you can do the following:
   * Administrative grouping and discovery - Attach tags to resources to aid in organization and
   * search. For example, you could search for all resources with the key name Project and the value
   * MyImportantProject. Or search for all resources with the key name Cost Center and the value
   * 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use
   * tags to restrict access to only an IAM customer managed policy that has a specified tag
   * attached. For examples of policies that show how to use tags to control access, see Control
   * access using IAM tags in the IAM User Guide. If any one of the tags is invalid or if you exceed
   * the allowed maximum number of tags, then the entire request fails and the resource is not
   * created. For more information about tagging, see Tagging IAM resources in the IAM User Guide.
   * Amazon Web Services always interprets the tag Value as a single string. If you need to store
   *
   * @returns Success
   *
   * @throws {@link Policies.TagPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagPolicy(
    request: Policies.TagPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.TagPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.TagPolicyError,
      },
      options,
    );
  }

  /**
   * Untag Policy
   *
   * @remarks
   * Removes the specified tags from the customer managed policy. For more information about
   * tagging, see Tagging IAM resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policies.UntagPolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagPolicy(
    request: Policies.UntagPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policies.UntagPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policies.UntagPolicyError,
      },
      options,
    );
  }
}

export namespace Policies {
  export type AttachRolePolicyRequestParams = {
    body2: ActionAttachRolePolicyRequest;
  };

  export class AttachRolePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachRolePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AttachUserPolicyRequestParams = {
    body2: ActionAttachUserPolicyRequest;
  };

  export class AttachUserPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachUserPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreatePolicyRequestParams = {
    body2: ActionCreatePolicyRequest;
  };

  export class CreatePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeletePolicyRequestParams = {
    body2: ActionDeletePolicyRequest;
  };

  export class DeletePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachRolePolicyRequestParams = {
    body2: ActionDetachRolePolicyRequest;
  };

  export class DetachRolePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachRolePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachUserPolicyRequestParams = {
    body2: ActionDetachUserPolicyRequest;
  };

  export class DetachUserPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachUserPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetPolicyRequestParams = {
    body2: ActionGetPolicyRequest;
  };

  export class GetPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListPoliciesRequestParams = {
    body2: ActionListPoliciesRequest;
  };

  export class ListPoliciesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPoliciesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagPolicyRequestParams = {
    body2: ActionTagPolicyRequest;
  };

  export class TagPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagPolicyRequestParams = {
    body2: ActionUntagPolicyRequest;
  };

  export class UntagPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
