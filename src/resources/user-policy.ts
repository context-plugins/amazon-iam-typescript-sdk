import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachUserPolicyRequestSchema,
  type ActionAttachUserPolicyRequest,
} from "../models/action-attach-user-policy-request.js";
import {
  actionDeleteUserPolicyRequestSchema,
  type ActionDeleteUserPolicyRequest,
} from "../models/action-delete-user-policy-request.js";
import {
  actionDetachUserPolicyRequestSchema,
  type ActionDetachUserPolicyRequest,
} from "../models/action-detach-user-policy-request.js";
import {
  actionGetUserPolicyRequestSchema,
  type ActionGetUserPolicyRequest,
} from "../models/action-get-user-policy-request.js";
import {
  actionListUserPoliciesRequestSchema,
  type ActionListUserPoliciesRequest,
} from "../models/action-list-user-policies-request.js";
import {
  actionPutUserPolicyRequestSchema,
  type ActionPutUserPolicyRequest,
} from "../models/action-put-user-policy-request.js";
import type { Servers } from "../servers.js";

export class UserPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link UserPolicy.AttachUserPolicy2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachUserPolicy2(
    request: UserPolicy.AttachUserPolicy2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPolicy.AttachUserPolicy2Error> {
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
        errorFactory: UserPolicy.AttachUserPolicy2Error,
      },
      options,
    );
  }

  /**
   * Delete User Policy
   *
   * @remarks
   * Deletes the specified inline policy that is embedded in the specified IAM user. A user can also
   * have managed policies attached to it. To detach a managed policy from a user, use
   * DetachUserPolicy. For more information about policies, refer to Managed policies and inline
   * policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link UserPolicy.DeleteUserPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPolicy(
    request: UserPolicy.DeleteUserPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPolicy.DeleteUserPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteUserPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteUserPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPolicy.DeleteUserPolicyError,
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
   * @throws {@link UserPolicy.DetachUserPolicy2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachUserPolicy2(
    request: UserPolicy.DetachUserPolicy2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPolicy.DetachUserPolicy2Error> {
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
        errorFactory: UserPolicy.DetachUserPolicy2Error,
      },
      options,
    );
  }

  /**
   * Get User Policy
   *
   * @remarks
   * Retrieves the specified inline policy document that is embedded in the specified IAM user.
   * Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL
   * decoding method to convert the policy back to plain JSON text. For example, if you use Java,
   * you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other
   * languages and SDKs provide similar functionality, and some SDKs do this decoding automatically.
   * An IAM user can also have managed policies attached to it. To retrieve a managed policy
   * document that is attached to a user, use GetPolicy to determine the policy's default version.
   * Then use GetPolicyVersion to retrieve the policy document. For more information about policies,
   * see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link UserPolicy.GetUserPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserPolicy(
    request: UserPolicy.GetUserPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPolicy.GetUserPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetUserPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetUserPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPolicy.GetUserPolicyError,
      },
      options,
    );
  }

  /**
   * List User Policies
   *
   * @remarks
   * Lists the names of the inline policies embedded in the specified IAM user. An IAM user can also
   * have managed policies attached to it. To list the managed policies that are attached to a user,
   * use ListAttachedUserPolicies. For more information about policies, see Managed policies and
   * inline policies in the IAM User Guide. You can paginate the results using the MaxItems and
   * Marker parameters. If there are no inline policies embedded with the specified user, the
   * operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link UserPolicy.ListUserPoliciesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserPolicies(
    request: UserPolicy.ListUserPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPolicy.ListUserPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListUserPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListUserPoliciesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPolicy.ListUserPoliciesError,
      },
      options,
    );
  }

  /**
   * Put User Policy
   *
   * @remarks
   * Adds or updates an inline policy document that is embedded in the specified IAM user. An IAM
   * user can also have a managed policy attached to it. To attach a managed policy to a user, use
   * AttachUserPolicy . To create a new managed policy, use CreatePolicy . For information about
   * policies, see Managed policies and inline policies in the IAM User Guide. For information about
   * the maximum number of inline policies that you can embed in a user, see IAM and STS quotas in
   * the IAM User Guide. Because policy documents can be large, you should use POST rather than GET
   * when calling PutUserPolicy. For general information about using the Query API with IAM, see
   * Making query requests in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link UserPolicy.PutUserPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putUserPolicy(
    request: UserPolicy.PutUserPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, UserPolicy.PutUserPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutUserPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutUserPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: UserPolicy.PutUserPolicyError,
      },
      options,
    );
  }
}

export namespace UserPolicy {
  export type AttachUserPolicy2Request = {
    body2: ActionAttachUserPolicyRequest;
  };

  export class AttachUserPolicy2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachUserPolicy2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPolicyRequestParams = {
    body2: ActionDeleteUserPolicyRequest;
  };

  export class DeleteUserPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachUserPolicy2Request = {
    body2: ActionDetachUserPolicyRequest;
  };

  export class DetachUserPolicy2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachUserPolicy2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetUserPolicyRequestParams = {
    body2: ActionGetUserPolicyRequest;
  };

  export class GetUserPolicyError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetUserPolicyError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListUserPoliciesRequestParams = {
    body2: ActionListUserPoliciesRequest;
  };

  export class ListUserPoliciesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListUserPoliciesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutUserPolicyRequestParams = {
    body2: ActionPutUserPolicyRequest;
  };

  export class PutUserPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutUserPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
