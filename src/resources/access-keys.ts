import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateAccessKeyRequestSchema,
  type ActionCreateAccessKeyRequest,
} from "../models/action-create-access-key-request.js";
import {
  actionDeleteAccessKeyRequestSchema,
  type ActionDeleteAccessKeyRequest,
} from "../models/action-delete-access-key-request.js";
import {
  actionListAccessKeysRequestSchema,
  type ActionListAccessKeysRequest,
} from "../models/action-list-access-keys-request.js";
import {
  actionUpdateAccessKeyRequestSchema,
  type ActionUpdateAccessKeyRequest,
} from "../models/action-update-access-key-request.js";
import type { Servers } from "../servers.js";

export class AccessKeys {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Key
   *
   * @remarks
   * Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services
   * access key ID for the specified user. The default status for new keys is Active. If you do not
   * specify a user name, IAM determines the user name implicitly based on the Amazon Web Services
   * access key ID signing the request. This operation works for access keys under the Amazon Web
   * Services account. Consequently, you can use this operation to manage Amazon Web Services
   * account root user credentials. This is true even if the Amazon Web Services account has no
   * associated users. For information about quotas on the number of keys you can create, see IAM
   * and STS quotas in the IAM User Guide. To ensure the security of your Amazon Web Services
   * account, the secret access key is accessible only during key and user creation. You must save
   * the key (for example, in a text file) if you want to be able to access it again. If a secret
   * key is lost, you can delete the access keys for the associated user and then create new keys.
   *
   * @returns Success
   *
   * @throws {@link AccessKeys.CreateAccessKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAccessKey(
    request: AccessKeys.CreateAccessKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessKeys.CreateAccessKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateAccessKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateAccessKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessKeys.CreateAccessKeyError,
      },
      options,
    );
  }

  /**
   * Delete Access Key
   *
   * @remarks
   * Deletes the access key pair associated with the specified IAM user. If you do not specify a
   * user name, IAM determines the user name implicitly based on the Amazon Web Services access key
   * ID signing the request. This operation works for access keys under the Amazon Web Services
   * account. Consequently, you can use this operation to manage Amazon Web Services account root
   * user credentials even if the Amazon Web Services account has no associated users.
   *
   * @returns Success
   *
   * @throws {@link AccessKeys.DeleteAccessKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessKey(
    request: AccessKeys.DeleteAccessKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessKeys.DeleteAccessKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteAccessKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteAccessKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessKeys.DeleteAccessKeyError,
      },
      options,
    );
  }

  /**
   * List Access Keys
   *
   * @remarks
   * Returns information about the access key IDs associated with the specified IAM user. If there
   * is none, the operation returns an empty list. Although each user is limited to a small number
   * of keys, you can still paginate the results using the MaxItems and Marker parameters. If the
   * UserName is not specified, the user name is determined implicitly based on the Amazon Web
   * Services access key ID used to sign the request. If a temporary access key is used, then
   * UserName is required. If a long-term key is assigned to the user, then UserName is not
   * required. This operation works for access keys under the Amazon Web Services account. If the
   * Amazon Web Services account has no associated users, the root user returns it's own access key
   * IDs by running this command. To ensure the security of your Amazon Web Services account, the
   * secret access key is accessible only during key and user creation.
   *
   * @returns Success
   *
   * @throws {@link AccessKeys.ListAccessKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccessKeys(
    request: AccessKeys.ListAccessKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessKeys.ListAccessKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListAccessKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListAccessKeysRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessKeys.ListAccessKeysError,
      },
      options,
    );
  }

  /**
   * Update Access Key
   *
   * @remarks
   * Changes the status of the specified access key from Active to Inactive, or vice versa. This
   * operation can be used to disable a user's key as part of a key rotation workflow. If the
   * UserName is not specified, the user name is determined implicitly based on the Amazon Web
   * Services access key ID used to sign the request. If a temporary access key is used, then
   * UserName is required. If a long-term key is assigned to the user, then UserName is not
   * required. This operation works for access keys under the Amazon Web Services account.
   * Consequently, you can use this operation to manage Amazon Web Services account root user
   * credentials even if the Amazon Web Services account has no associated users. For information
   * about rotating keys, see Managing keys and certificates in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link AccessKeys.UpdateAccessKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccessKey(
    request: AccessKeys.UpdateAccessKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccessKeys.UpdateAccessKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateAccessKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateAccessKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccessKeys.UpdateAccessKeyError,
      },
      options,
    );
  }
}

export namespace AccessKeys {
  export type CreateAccessKeyRequestParams = {
    body2: ActionCreateAccessKeyRequest;
  };

  export class CreateAccessKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessKeyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAccessKeyRequestParams = {
    body2: ActionDeleteAccessKeyRequest;
  };

  export class DeleteAccessKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessKeyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAccessKeysRequestParams = {
    body2: ActionListAccessKeysRequest;
  };

  export class ListAccessKeysError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessKeysError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAccessKeyRequestParams = {
    body2: ActionUpdateAccessKeyRequest;
  };

  export class UpdateAccessKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccessKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
