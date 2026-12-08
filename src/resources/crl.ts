import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { crlDetailResponseSchema, type CrlDetailResponse } from "../models/crl-detail-response.js";
import { crlRequestSchema, type CrlRequest } from "../models/crl-request.js";
import { crlsRequestSchema, type CrlsRequest } from "../models/crls-request.js";
import { listCrlsResponseSchema, type ListCrlsResponse } from "../models/list-crls-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Crl {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Crl
   *
   * @remarks
   * Deletes a certificate revocation list (CRL). Required permissions: rolesanywhere:DeleteCrl.
   *
   * @returns Success
   *
   * @throws {@link Crl.DeleteCrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCrl(
    request: Crl.DeleteCrlRequest,
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Crl.DeleteCrlError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crl/{crlId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "crlId", value: request.crlId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Crl.DeleteCrlError,
      },
      options,
    );
  }

  /**
   * Get Crl
   *
   * @remarks
   * Gets a certificate revocation list (CRL). Required permissions: rolesanywhere:GetCrl.
   *
   * @returns Success
   *
   * @throws {@link Crl.GetCrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCrl(
    request: Crl.GetCrlRequest,
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Crl.GetCrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crl/{crlId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "crlId", value: request.crlId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Crl.GetCrlError,
      },
      options,
    );
  }

  /**
   * Import Crl
   *
   * @remarks
   * Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been
   * revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must
   * be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials.
   * Required permissions: rolesanywhere:ImportCrl.
   *
   * @returns Success
   *
   * @throws {@link Crl.ImportCrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importCrl(
    request: Crl.ImportCrlRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Crl.ImportCrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => crlsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Crl.ImportCrlError,
      },
      options,
    );
  }

  /**
   * List Crls
   *
   * @remarks
   * Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web
   * Services Region. Required permissions: rolesanywhere:ListCrls.
   *
   * @returns Success
   *
   * @throws {@link Crl.ListCrlsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCrls(
    request: Crl.ListCrlsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCrlsResponse, Crl.ListCrlsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCrlsResponseSchema },
        errorFactory: Crl.ListCrlsError,
      },
      options,
    );
  }

  /**
   * Update Crl
   *
   * @remarks
   * Updates the certificate revocation list (CRL). A CRL is a list of certificates that have been
   * revoked by the issuing certificate authority (CA). IAM Roles Anywhere validates against the CRL
   * before issuing credentials. Required permissions: rolesanywhere:UpdateCrl.
   *
   * @returns Success
   *
   * @throws {@link Crl.UpdateCrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCrl(
    request: Crl.UpdateCrlRequest,
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Crl.UpdateCrlError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crl/{crlId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "crlId", value: request.crlId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => crlRequestSchema)) },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Crl.UpdateCrlError,
      },
      options,
    );
  }
}

export namespace Crl {
  export type DeleteCrlRequest = {
    /** The unique identifier of the certificate revocation list (CRL). */
    crlId: string;
  };

  export class DeleteCrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCrlError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type GetCrlRequest = {
    /** The unique identifier of the certificate revocation list (CRL). */
    crlId: string;
  };

  export class GetCrlError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCrlError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type ImportCrlRequest = {
    body?: CrlsRequest;
  };

  export class ImportCrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportCrlError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCrlsRequest = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListCrlsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCrlsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateCrlRequest = {
    /** The unique identifier of the certificate revocation list (CRL). */
    crlId: string;
    body?: CrlRequest;
  };

  export class UpdateCrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCrlError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
