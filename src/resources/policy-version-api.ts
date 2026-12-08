import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreatePolicyVersionRequestSchema,
  type ActionCreatePolicyVersionRequest,
} from "../models/action-create-policy-version-request.js";
import {
  actionDeletePolicyVersionRequestSchema,
  type ActionDeletePolicyVersionRequest,
} from "../models/action-delete-policy-version-request.js";
import {
  actionGetPolicyVersionRequestSchema,
  type ActionGetPolicyVersionRequest,
} from "../models/action-get-policy-version-request.js";
import {
  actionListPolicyVersionsRequestSchema,
  type ActionListPolicyVersionsRequest,
} from "../models/action-list-policy-versions-request.js";
import type { Servers } from "../servers.js";

export class PolicyVersionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Policy Version
   *
   * @remarks
   * Creates a new version of the specified managed policy. To update a managed policy, you create a
   * new policy version. A managed policy can have up to five versions. If the policy has five
   * versions, you must delete an existing version using DeletePolicyVersion before you create a new
   * version. Optionally, you can set the new version as the policy's default version. The default
   * version is the version that is in effect for the IAM users, groups, and roles to which the
   * policy is attached. For more information about managed policy versions, see Versioning for
   * managed policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link PolicyVersionApi.CreatePolicyVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPolicyVersion(
    request: PolicyVersionApi.CreatePolicyVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PolicyVersionApi.CreatePolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreatePolicyVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreatePolicyVersionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: PolicyVersionApi.CreatePolicyVersionError,
      },
      options,
    );
  }

  /**
   * Delete Policy Version
   *
   * @remarks
   * Deletes the specified version from the specified managed policy. You cannot delete the default
   * version from a policy using this operation. To delete the default version from a policy, use
   * DeletePolicy. To find out which version of a policy is marked as the default version, use
   * ListPolicyVersions. For information about versions for managed policies, see Versioning for
   * managed policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link PolicyVersionApi.DeletePolicyVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePolicyVersion(
    request: PolicyVersionApi.DeletePolicyVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PolicyVersionApi.DeletePolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeletePolicyVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeletePolicyVersionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: PolicyVersionApi.DeletePolicyVersionError,
      },
      options,
    );
  }

  /**
   * Get Policy Version
   *
   * @remarks
   * Retrieves information about the specified version of the specified managed policy, including
   * the policy document. Policies returned by this operation are URL-encoded compliant with RFC
   * 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For
   * example, if you use Java, you can use the decode method of the java.net.URLDecoder utility
   * class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do
   * this decoding automatically. To list the available versions for a policy, use
   * ListPolicyVersions. This operation retrieves information about managed policies. To retrieve
   * information about an inline policy that is embedded in a user, group, or role, use
   * GetUserPolicy, GetGroupPolicy, or GetRolePolicy. For more information about the types of
   * policies, see Managed policies and inline policies in the IAM User Guide. For more information
   * about managed policy versions, see Versioning for managed policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link PolicyVersionApi.GetPolicyVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPolicyVersion(
    request: PolicyVersionApi.GetPolicyVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PolicyVersionApi.GetPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetPolicyVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetPolicyVersionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: PolicyVersionApi.GetPolicyVersionError,
      },
      options,
    );
  }

  /**
   * List Policy Versions
   *
   * @remarks
   * Lists information about the versions of the specified managed policy, including the version
   * that is currently set as the policy's default version. For more information about managed
   * policies, see Managed policies and inline policies in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link PolicyVersionApi.ListPolicyVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyVersions(
    request: PolicyVersionApi.ListPolicyVersionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PolicyVersionApi.ListPolicyVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListPolicyVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListPolicyVersionsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: PolicyVersionApi.ListPolicyVersionsError,
      },
      options,
    );
  }
}

export namespace PolicyVersionApi {
  export type CreatePolicyVersionRequestParams = {
    body2: ActionCreatePolicyVersionRequest;
  };

  export class CreatePolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePolicyVersionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeletePolicyVersionRequestParams = {
    body2: ActionDeletePolicyVersionRequest;
  };

  export class DeletePolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyVersionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetPolicyVersionRequestParams = {
    body2: ActionGetPolicyVersionRequest;
  };

  export class GetPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPolicyVersionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListPolicyVersionsRequestParams = {
    body2: ActionListPolicyVersionsRequest;
  };

  export class ListPolicyVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyVersionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
