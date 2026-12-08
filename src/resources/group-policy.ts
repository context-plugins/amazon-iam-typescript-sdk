import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachGroupPolicyRequestSchema,
  type ActionAttachGroupPolicyRequest,
} from "../models/action-attach-group-policy-request.js";
import {
  actionDeleteGroupPolicyRequestSchema,
  type ActionDeleteGroupPolicyRequest,
} from "../models/action-delete-group-policy-request.js";
import {
  actionDetachGroupPolicyRequestSchema,
  type ActionDetachGroupPolicyRequest,
} from "../models/action-detach-group-policy-request.js";
import {
  actionGetGroupPolicyRequestSchema,
  type ActionGetGroupPolicyRequest,
} from "../models/action-get-group-policy-request.js";
import {
  actionListGroupPoliciesRequestSchema,
  type ActionListGroupPoliciesRequest,
} from "../models/action-list-group-policies-request.js";
import {
  actionPutGroupPolicyRequestSchema,
  type ActionPutGroupPolicyRequest,
} from "../models/action-put-group-policy-request.js";
import type { Servers } from "../servers.js";

export class GroupPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Group Policy
   *
   * @remarks
   * Attaches the specified managed policy to the specified IAM group. You use this operation to
   * attach a managed policy to a group. To embed an inline policy in a group, use PutGroupPolicy .
   * As a best practice, you can validate your IAM policies. To learn more, see Validating IAM
   * policies in the IAM User Guide. For more information about policies, see Managed policies and
   * inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link GroupPolicy.AttachGroupPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachGroupPolicy(
    request: GroupPolicy.AttachGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GroupPolicy.AttachGroupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachGroupPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GroupPolicy.AttachGroupPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Group Policy
   *
   * @remarks
   * Deletes the specified inline policy that is embedded in the specified IAM group. A group can
   * also have managed policies attached to it. To detach a managed policy from a group, use
   * DetachGroupPolicy. For more information about policies, refer to Managed policies and inline
   * policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link GroupPolicy.DeleteGroupPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGroupPolicy(
    request: GroupPolicy.DeleteGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GroupPolicy.DeleteGroupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteGroupPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GroupPolicy.DeleteGroupPolicyError,
      },
      options,
    );
  }

  /**
   * Detach Group Policy
   *
   * @remarks
   * Removes the specified managed policy from the specified IAM group. A group can also have inline
   * policies embedded with it. To delete an inline policy, use DeleteGroupPolicy. For information
   * about policies, see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link GroupPolicy.DetachGroupPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachGroupPolicy(
    request: GroupPolicy.DetachGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GroupPolicy.DetachGroupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachGroupPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GroupPolicy.DetachGroupPolicyError,
      },
      options,
    );
  }

  /**
   * Get Group Policy
   *
   * @remarks
   * Retrieves the specified inline policy document that is embedded in the specified IAM group.
   * Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL
   * decoding method to convert the policy back to plain JSON text. For example, if you use Java,
   * you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other
   * languages and SDKs provide similar functionality, and some SDKs do this decoding automatically.
   * An IAM group can also have managed policies attached to it. To retrieve a managed policy
   * document that is attached to a group, use GetPolicy to determine the policy's default version,
   * then use GetPolicyVersion to retrieve the policy document. For more information about policies,
   * see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link GroupPolicy.GetGroupPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGroupPolicy(
    request: GroupPolicy.GetGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GroupPolicy.GetGroupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetGroupPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GroupPolicy.GetGroupPolicyError,
      },
      options,
    );
  }

  /**
   * List Group Policies
   *
   * @remarks
   * Lists the names of the inline policies that are embedded in the specified IAM group. An IAM
   * group can also have managed policies attached to it. To list the managed policies that are
   * attached to a group, use ListAttachedGroupPolicies. For more information about policies, see
   * Managed policies and inline policies in the IAM User Guide. You can paginate the results using
   * the MaxItems and Marker parameters. If there are no inline policies embedded with the specified
   * group, the operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link GroupPolicy.ListGroupPoliciesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGroupPolicies(
    request: GroupPolicy.ListGroupPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GroupPolicy.ListGroupPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListGroupPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListGroupPoliciesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GroupPolicy.ListGroupPoliciesError,
      },
      options,
    );
  }

  /**
   * Put Group Policy
   *
   * @remarks
   * Adds or updates an inline policy document that is embedded in the specified IAM group. A user
   * can also have managed policies attached to it. To attach a managed policy to a group, use
   * AttachGroupPolicy . To create a new managed policy, use CreatePolicy . For information about
   * policies, see Managed policies and inline policies in the IAM User Guide. For information about
   * the maximum number of inline policies that you can embed in a group, see IAM and STS quotas in
   * the IAM User Guide. Because policy documents can be large, you should use POST rather than GET
   * when calling PutGroupPolicy. For general information about using the Query API with IAM, see
   * Making query requests in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link GroupPolicy.PutGroupPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putGroupPolicy(
    request: GroupPolicy.PutGroupPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, GroupPolicy.PutGroupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutGroupPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutGroupPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GroupPolicy.PutGroupPolicyError,
      },
      options,
    );
  }
}

export namespace GroupPolicy {
  export type AttachGroupPolicyRequestParams = {
    body2: ActionAttachGroupPolicyRequest;
  };

  export class AttachGroupPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachGroupPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGroupPolicyRequestParams = {
    body2: ActionDeleteGroupPolicyRequest;
  };

  export class DeleteGroupPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachGroupPolicyRequestParams = {
    body2: ActionDetachGroupPolicyRequest;
  };

  export class DetachGroupPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachGroupPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetGroupPolicyRequestParams = {
    body2: ActionGetGroupPolicyRequest;
  };

  export class GetGroupPolicyError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupPolicyError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupPoliciesRequestParams = {
    body2: ActionListGroupPoliciesRequest;
  };

  export class ListGroupPoliciesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupPoliciesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutGroupPolicyRequestParams = {
    body2: ActionPutGroupPolicyRequest;
  };

  export class PutGroupPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutGroupPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
