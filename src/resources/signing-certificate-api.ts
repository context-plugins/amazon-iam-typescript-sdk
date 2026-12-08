import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteSigningCertificateRequestSchema,
  type ActionDeleteSigningCertificateRequest,
} from "../models/action-delete-signing-certificate-request.js";
import {
  actionListSigningCertificatesRequestSchema,
  type ActionListSigningCertificatesRequest,
} from "../models/action-list-signing-certificates-request.js";
import {
  actionUpdateSigningCertificateRequestSchema,
  type ActionUpdateSigningCertificateRequest,
} from "../models/action-update-signing-certificate-request.js";
import type { Servers } from "../servers.js";

export class SigningCertificateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Signing Certificate
   *
   * @remarks
   * Deletes a signing certificate associated with the specified IAM user. If you do not specify a
   * user name, IAM determines the user name implicitly based on the Amazon Web Services access key
   * ID signing the request. This operation works for access keys under the Amazon Web Services
   * account. Consequently, you can use this operation to manage Amazon Web Services account root
   * user credentials even if the Amazon Web Services account has no associated IAM users.
   *
   * @returns Success
   *
   * @throws {@link SigningCertificateApi.DeleteSigningCertificateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSigningCertificate(
    request: SigningCertificateApi.DeleteSigningCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SigningCertificateApi.DeleteSigningCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSigningCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteSigningCertificateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SigningCertificateApi.DeleteSigningCertificateError,
      },
      options,
    );
  }

  /**
   * List Signing Certificates
   *
   * @remarks
   * Returns information about the signing certificates associated with the specified IAM user. If
   * none exists, the operation returns an empty list. Although each user is limited to a small
   * number of signing certificates, you can still paginate the results using the MaxItems and
   * Marker parameters. If the UserName field is not specified, the user name is determined
   * implicitly based on the Amazon Web Services access key ID used to sign the request for this
   * operation. This operation works for access keys under the Amazon Web Services account.
   * Consequently, you can use this operation to manage Amazon Web Services account root user
   * credentials even if the Amazon Web Services account has no associated users.
   *
   * @returns Success
   *
   * @throws {@link SigningCertificateApi.ListSigningCertificatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSigningCertificates(
    request: SigningCertificateApi.ListSigningCertificatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SigningCertificateApi.ListSigningCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListSigningCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListSigningCertificatesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SigningCertificateApi.ListSigningCertificatesError,
      },
      options,
    );
  }

  /**
   * Update Signing Certificate
   *
   * @remarks
   * Changes the status of the specified user signing certificate from active to disabled, or vice
   * versa. This operation can be used to disable an IAM user's signing certificate as part of a
   * certificate rotation work flow. If the UserName field is not specified, the user name is
   * determined implicitly based on the Amazon Web Services access key ID used to sign the request.
   * This operation works for access keys under the Amazon Web Services account. Consequently, you
   * can use this operation to manage Amazon Web Services account root user credentials even if the
   * Amazon Web Services account has no associated users.
   *
   * @returns Success
   *
   * @throws {@link SigningCertificateApi.UpdateSigningCertificateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSigningCertificate(
    request: SigningCertificateApi.UpdateSigningCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SigningCertificateApi.UpdateSigningCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateSigningCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionUpdateSigningCertificateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SigningCertificateApi.UpdateSigningCertificateError,
      },
      options,
    );
  }
}

export namespace SigningCertificateApi {
  export type DeleteSigningCertificateRequestParams = {
    body2: ActionDeleteSigningCertificateRequest;
  };

  export class DeleteSigningCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSigningCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSigningCertificatesRequestParams = {
    body2: ActionListSigningCertificatesRequest;
  };

  export class ListSigningCertificatesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSigningCertificatesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSigningCertificateRequestParams = {
    body2: ActionUpdateSigningCertificateRequest;
  };

  export class UpdateSigningCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSigningCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
