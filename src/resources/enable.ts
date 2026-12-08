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
import {
  profileDetailResponseSchema,
  type ProfileDetailResponse,
} from "../models/profile-detail-response.js";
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
import type { Servers } from "../servers.js";

export class Enable {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Enable Crl
   *
   * @remarks
   * Enables a certificate revocation list (CRL). When enabled, certificates stored in the CRL are
   * unauthorized to receive session credentials. Required permissions: rolesanywhere:EnableCrl.
   *
   * @returns Success
   *
   * @throws {@link Enable.EnableCrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableCrl(
    request: Enable.EnableCrlRequest,
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Enable.EnableCrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crl/{crlId}/enable"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "crlId", value: request.crlId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Enable.EnableCrlError,
      },
      options,
    );
  }

  /**
   * Enable Profile
   *
   * @remarks
   * Enables temporary credential requests for a profile. Required permissions:
   * rolesanywhere:EnableProfile.
   *
   * @returns Success
   *
   * @throws {@link Enable.EnableProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableProfile(
    request: Enable.EnableProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Enable.EnableProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profile/{profileId}/enable"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Enable.EnableProfileError,
      },
      options,
    );
  }

  /**
   * Enable Trust Anchor
   *
   * @remarks
   * Enables a trust anchor. When enabled, certificates in the trust anchor chain are authorized for
   * trust validation. Required permissions: rolesanywhere:EnableTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Enable.EnableTrustAnchorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableTrustAnchor(
    request: Enable.EnableTrustAnchorRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Enable.EnableTrustAnchorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/trustanchor/{trustAnchorId}/enable",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "trustAnchorId", value: request.trustAnchorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Enable.EnableTrustAnchorError,
      },
      options,
    );
  }
}

export namespace Enable {
  export type EnableCrlRequest = {
    /** The unique identifier of the certificate revocation list (CRL). */
    crlId: string;
  };

  export class EnableCrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableCrlError> = [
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

  export type EnableProfileRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
  };

  export class EnableProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableProfileError> = [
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

  export type EnableTrustAnchorRequest = {
    /** The unique identifier of the trust anchor. */
    trustAnchorId: string;
  };

  export class EnableTrustAnchorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableTrustAnchorError> = [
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
}
