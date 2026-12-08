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
import {
  listTrustAnchorsResponseSchema,
  type ListTrustAnchorsResponse,
} from "../models/list-trust-anchors-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  trustAnchorDetailResponseSchema,
  type TrustAnchorDetailResponse,
} from "../models/trust-anchor-detail-response.js";
import { trustanchorRequestSchema, type TrustanchorRequest } from "../models/trustanchor-request.js";
import { trustanchorsRequestSchema, type TrustanchorsRequest } from "../models/trustanchors-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Trustanchor {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Trust Anchor
   *
   * @remarks
   * Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate
   * authority (CA). You can define a trust anchor as a reference to an Private Certificate
   * Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can
   * authenticate with the trust anchor using certificates issued by the CA in exchange for
   * temporary Amazon Web Services credentials. Required permissions:
   * rolesanywhere:CreateTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Trustanchor.CreateTrustAnchor2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrustAnchor2(
    request: Trustanchor.CreateTrustAnchor2Request = {},
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Trustanchor.CreateTrustAnchor2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/trustanchors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trustanchorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Trustanchor.CreateTrustAnchor2Error,
      },
      options,
    );
  }

  /**
   * Delete Trust Anchor
   *
   * @remarks
   * Deletes a trust anchor. Required permissions: rolesanywhere:DeleteTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Trustanchor.DeleteTrustAnchorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrustAnchor(
    request: Trustanchor.DeleteTrustAnchorRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Trustanchor.DeleteTrustAnchorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/trustanchor/{trustAnchorId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "trustAnchorId", value: request.trustAnchorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Trustanchor.DeleteTrustAnchorError,
      },
      options,
    );
  }

  /**
   * Get Trust Anchor
   *
   * @remarks
   * Gets a trust anchor. Required permissions: rolesanywhere:GetTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Trustanchor.GetTrustAnchorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrustAnchor(
    request: Trustanchor.GetTrustAnchorRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Trustanchor.GetTrustAnchorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/trustanchor/{trustAnchorId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "trustAnchorId", value: request.trustAnchorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Trustanchor.GetTrustAnchorError,
      },
      options,
    );
  }

  /**
   * List Trust Anchors
   *
   * @remarks
   * Lists the trust anchors in the authenticated account and Amazon Web Services Region. Required
   * permissions: rolesanywhere:ListTrustAnchors.
   *
   * @returns Success
   *
   * @throws {@link Trustanchor.ListTrustAnchors2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTrustAnchors2(
    request: Trustanchor.ListTrustAnchors2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListTrustAnchorsResponse, Trustanchor.ListTrustAnchors2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/trustanchors"),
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
        success: { kind: "json", schema: listTrustAnchorsResponseSchema },
        errorFactory: Trustanchor.ListTrustAnchors2Error,
      },
      options,
    );
  }

  /**
   * Update Trust Anchor
   *
   * @remarks
   * Updates a trust anchor. You establish trust between IAM Roles Anywhere and your certificate
   * authority (CA) by configuring a trust anchor. You can define a trust anchor as a reference to
   * an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web
   * Services workloads can authenticate with the trust anchor using certificates issued by the CA
   * in exchange for temporary Amazon Web Services credentials. Required permissions:
   * rolesanywhere:UpdateTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Trustanchor.UpdateTrustAnchorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTrustAnchor(
    request: Trustanchor.UpdateTrustAnchorRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Trustanchor.UpdateTrustAnchorError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/trustanchor/{trustAnchorId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "trustAnchorId", value: request.trustAnchorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trustanchorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Trustanchor.UpdateTrustAnchorError,
      },
      options,
    );
  }
}

export namespace Trustanchor {
  export type CreateTrustAnchor2Request = {
    body?: TrustanchorsRequest;
  };

  export class CreateTrustAnchor2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrustAnchor2Error> = [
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

  export type DeleteTrustAnchorRequest = {
    /** The unique identifier of the trust anchor. */
    trustAnchorId: string;
  };

  export class DeleteTrustAnchorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustAnchorError> = [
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

  export type GetTrustAnchorRequest = {
    /** The unique identifier of the trust anchor. */
    trustAnchorId: string;
  };

  export class GetTrustAnchorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustAnchorError> = [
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

  export type ListTrustAnchors2Request = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListTrustAnchors2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrustAnchors2Error> = [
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

  export type UpdateTrustAnchorRequest = {
    /** The unique identifier of the trust anchor. */
    trustAnchorId: string;
    body?: TrustanchorRequest;
  };

  export class UpdateTrustAnchorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTrustAnchorError> = [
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
