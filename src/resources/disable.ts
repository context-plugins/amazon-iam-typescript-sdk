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

export class Disable {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Crl
   *
   * @remarks
   * Disables a certificate revocation list (CRL). Required permissions: rolesanywhere:DisableCrl.
   *
   * @returns Success
   *
   * @throws {@link Disable.DisableCrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableCrl(
    request: Disable.DisableCrlRequest,
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Disable.DisableCrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crl/{crlId}/disable"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "crlId", value: request.crlId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Disable.DisableCrlError,
      },
      options,
    );
  }

  /**
   * Disable Profile
   *
   * @remarks
   * Disables a profile. When disabled, temporary credential requests with this profile fail.
   * Required permissions: rolesanywhere:DisableProfile.
   *
   * @returns Success
   *
   * @throws {@link Disable.DisableProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableProfile(
    request: Disable.DisableProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Disable.DisableProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/profile/{profileId}/disable",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Disable.DisableProfileError,
      },
      options,
    );
  }

  /**
   * Disable Trust Anchor
   *
   * @remarks
   * Disables a trust anchor. When disabled, temporary credential requests specifying this trust
   * anchor are unauthorized. Required permissions: rolesanywhere:DisableTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Disable.DisableTrustAnchorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableTrustAnchor(
    request: Disable.DisableTrustAnchorRequest,
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Disable.DisableTrustAnchorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/trustanchor/{trustAnchorId}/disable",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "trustAnchorId", value: request.trustAnchorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Disable.DisableTrustAnchorError,
      },
      options,
    );
  }
}

export namespace Disable {
  export type DisableCrlRequest = {
    /** The unique identifier of the certificate revocation list (CRL). */
    crlId: string;
  };

  export class DisableCrlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableCrlError> = [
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

  export type DisableProfileRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
  };

  export class DisableProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableProfileError> = [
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

  export type DisableTrustAnchorRequest = {
    /** The unique identifier of the trust anchor. */
    trustAnchorId: string;
  };

  export class DisableTrustAnchorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableTrustAnchorError> = [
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
