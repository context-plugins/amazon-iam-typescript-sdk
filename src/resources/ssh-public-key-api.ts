import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteSshPublicKeyRequestSchema,
  type ActionDeleteSshPublicKeyRequest,
} from "../models/action-delete-ssh-public-key-request.js";
import {
  actionGetSshPublicKeyRequestSchema,
  type ActionGetSshPublicKeyRequest,
} from "../models/action-get-ssh-public-key-request.js";
import {
  actionListSshPublicKeysRequestSchema,
  type ActionListSshPublicKeysRequest,
} from "../models/action-list-ssh-public-keys-request.js";
import {
  actionUpdateSshPublicKeyRequestSchema,
  type ActionUpdateSshPublicKeyRequest,
} from "../models/action-update-ssh-public-key-request.js";
import type { Servers } from "../servers.js";

export class SshPublicKeyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete SSHPublic Key
   *
   * @remarks
   * Deletes the specified SSH public key. The SSH public key deleted by this operation is used only
   * for authenticating the associated IAM user to an CodeCommit repository. For more information
   * about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH
   * connections in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link SshPublicKeyApi.DeleteSshPublicKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSshPublicKey(
    request: SshPublicKeyApi.DeleteSshPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SshPublicKeyApi.DeleteSshPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSSHPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSshPublicKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SshPublicKeyApi.DeleteSshPublicKeyError,
      },
      options,
    );
  }

  /**
   * Get SSHPublic Key
   *
   * @remarks
   * Retrieves the specified SSH public key, including metadata about the key. The SSH public key
   * retrieved by this operation is used only for authenticating the associated IAM user to an
   * CodeCommit repository. For more information about using SSH keys to authenticate to an
   * CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link SshPublicKeyApi.GetSshPublicKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSshPublicKey(
    request: SshPublicKeyApi.GetSshPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SshPublicKeyApi.GetSshPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSSHPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetSshPublicKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SshPublicKeyApi.GetSshPublicKeyError,
      },
      options,
    );
  }

  /**
   * List SSHPublic Keys
   *
   * @remarks
   * Returns information about the SSH public keys associated with the specified IAM user. If none
   * exists, the operation returns an empty list. The SSH public keys returned by this operation are
   * used only for authenticating the IAM user to an CodeCommit repository. For more information
   * about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH
   * connections in the CodeCommit User Guide. Although each user is limited to a small number of
   * keys, you can still paginate the results using the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link SshPublicKeyApi.ListSshPublicKeysError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSshPublicKeys(
    request: SshPublicKeyApi.ListSshPublicKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SshPublicKeyApi.ListSshPublicKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListSSHPublicKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListSshPublicKeysRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SshPublicKeyApi.ListSshPublicKeysError,
      },
      options,
    );
  }

  /**
   * Update SSHPublic Key
   *
   * @remarks
   * Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are
   * inactive cannot be used for authentication. This operation can be used to disable a user's SSH
   * public key as part of a key rotation work flow. The SSH public key affected by this operation
   * is used only for authenticating the associated IAM user to an CodeCommit repository. For more
   * information about using SSH keys to authenticate to an CodeCommit repository, see Set up
   * CodeCommit for SSH connections in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link SshPublicKeyApi.UpdateSshPublicKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSshPublicKey(
    request: SshPublicKeyApi.UpdateSshPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SshPublicKeyApi.UpdateSshPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateSSHPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateSshPublicKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SshPublicKeyApi.UpdateSshPublicKeyError,
      },
      options,
    );
  }
}

export namespace SshPublicKeyApi {
  export type DeleteSshPublicKeyRequestParams = {
    body2: ActionDeleteSshPublicKeyRequest;
  };

  export class DeleteSshPublicKeyError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSshPublicKeyError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetSshPublicKeyRequestParams = {
    body2: ActionGetSshPublicKeyRequest;
  };

  export class GetSshPublicKeyError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSshPublicKeyError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSshPublicKeysRequestParams = {
    body2: ActionListSshPublicKeysRequest;
  };

  export class ListSshPublicKeysError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSshPublicKeysError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSshPublicKeyRequestParams = {
    body2: ActionUpdateSshPublicKeyRequest;
  };

  export class UpdateSshPublicKeyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSshPublicKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
