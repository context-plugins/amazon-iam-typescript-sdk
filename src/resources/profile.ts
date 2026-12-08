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
import { listProfilesResponseSchema, type ListProfilesResponse } from "../models/list-profiles-response.js";
import {
  profileDetailResponseSchema,
  type ProfileDetailResponse,
} from "../models/profile-detail-response.js";
import { profileRequestSchema, type ProfileRequest } from "../models/profile-request.js";
import { profilesRequestSchema, type ProfilesRequest } from "../models/profiles-request.js";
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

export class Profile {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Profile
   *
   * @remarks
   * Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You
   * use profiles to intersect permissions with IAM managed policies. Required permissions:
   * rolesanywhere:CreateProfile.
   *
   * @returns Success
   *
   * @throws {@link Profile.CreateProfile2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProfile2(
    request: Profile.CreateProfile2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Profile.CreateProfile2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => profilesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Profile.CreateProfile2Error,
      },
      options,
    );
  }

  /**
   * Delete Profile
   *
   * @remarks
   * Deletes a profile. Required permissions: rolesanywhere:DeleteProfile.
   *
   * @returns Success
   *
   * @throws {@link Profile.DeleteProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProfile(
    request: Profile.DeleteProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Profile.DeleteProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profile/{profileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Profile.DeleteProfileError,
      },
      options,
    );
  }

  /**
   * Get Profile
   *
   * @remarks
   * Gets a profile. Required permissions: rolesanywhere:GetProfile.
   *
   * @returns Success
   *
   * @throws {@link Profile.GetProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfile(
    request: Profile.GetProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Profile.GetProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profile/{profileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Profile.GetProfileError,
      },
      options,
    );
  }

  /**
   * List Profiles
   *
   * @remarks
   * Lists all profiles in the authenticated account and Amazon Web Services Region. Required
   * permissions: rolesanywhere:ListProfiles.
   *
   * @returns Success
   *
   * @throws {@link Profile.ListProfiles2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfiles2(
    request: Profile.ListProfiles2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListProfilesResponse, Profile.ListProfiles2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profiles"),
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
        success: { kind: "json", schema: listProfilesResponseSchema },
        errorFactory: Profile.ListProfiles2Error,
      },
      options,
    );
  }

  /**
   * Update Profile
   *
   * @remarks
   * Updates a profile, a list of the roles that IAM Roles Anywhere service is trusted to assume.
   * You use profiles to intersect permissions with IAM managed policies. Required permissions:
   * rolesanywhere:UpdateProfile.
   *
   * @returns Success
   *
   * @throws {@link Profile.UpdateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProfile(
    request: Profile.UpdateProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Profile.UpdateProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profile/{profileId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => profileRequestSchema)) },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Profile.UpdateProfileError,
      },
      options,
    );
  }
}

export namespace Profile {
  export type CreateProfile2Request = {
    body?: ProfilesRequest;
  };

  export class CreateProfile2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfile2Error> = [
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

  export type DeleteProfileRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
  };

  export class DeleteProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileError> = [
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

  export type GetProfileRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
  };

  export class GetProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileError> = [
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

  export type ListProfiles2Request = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListProfiles2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfiles2Error> = [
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

  export type UpdateProfileRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
    body?: ProfileRequest;
  };

  export class UpdateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProfileError> = [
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
