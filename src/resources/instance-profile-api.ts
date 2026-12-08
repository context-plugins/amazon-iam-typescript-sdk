import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateInstanceProfileRequestSchema,
  type ActionCreateInstanceProfileRequest,
} from "../models/action-create-instance-profile-request.js";
import {
  actionDeleteInstanceProfileRequestSchema,
  type ActionDeleteInstanceProfileRequest,
} from "../models/action-delete-instance-profile-request.js";
import {
  actionGetInstanceProfileRequestSchema,
  type ActionGetInstanceProfileRequest,
} from "../models/action-get-instance-profile-request.js";
import {
  actionListInstanceProfilesForRoleRequestSchema,
  type ActionListInstanceProfilesForRoleRequest,
} from "../models/action-list-instance-profiles-for-role-request.js";
import {
  actionListInstanceProfilesRequestSchema,
  type ActionListInstanceProfilesRequest,
} from "../models/action-list-instance-profiles-request.js";
import {
  actionTagInstanceProfileRequestSchema,
  type ActionTagInstanceProfileRequest,
} from "../models/action-tag-instance-profile-request.js";
import {
  actionUntagInstanceProfileRequestSchema,
  type ActionUntagInstanceProfileRequest,
} from "../models/action-untag-instance-profile-request.js";
import type { Servers } from "../servers.js";

export class InstanceProfileApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Instance Profile
   *
   * @remarks
   * Creates a new instance profile. For information about instance profiles, see Using roles for
   * applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User
   * Guide. For information about the number of instance profiles you can create, see IAM object
   * quotas in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.CreateInstanceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInstanceProfile(
    request: InstanceProfileApi.CreateInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.CreateInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateInstanceProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.CreateInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Delete Instance Profile
   *
   * @remarks
   * Deletes the specified instance profile. The instance profile must not have an associated role.
   * Make sure that you do not have any Amazon EC2 instances running with the instance profile you
   * are about to delete. Deleting a role or instance profile that is associated with a running
   * instance will break any applications running on the instance. For more information about
   * instance profiles, see Using instance profiles in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.DeleteInstanceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstanceProfile(
    request: InstanceProfileApi.DeleteInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.DeleteInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteInstanceProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.DeleteInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Get Instance Profile
   *
   * @remarks
   * Retrieves information about the specified instance profile, including the instance profile's
   * path, GUID, ARN, and role. For more information about instance profiles, see Using instance
   * profiles in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.GetInstanceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceProfile(
    request: InstanceProfileApi.GetInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.GetInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetInstanceProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.GetInstanceProfileError,
      },
      options,
    );
  }

  /**
   * List Instance Profiles
   *
   * @remarks
   * Lists the instance profiles that have the specified path prefix. If there are none, the
   * operation returns an empty list. For more information about instance profiles, see Using
   * instance profiles in the IAM User Guide. IAM resource-listing operations return a subset of the
   * available attributes for the resource. For example, this operation does not return tags, even
   * though they are an attribute of the returned object. To view all of the information for an
   * instance profile, see GetInstanceProfile. You can paginate the results using the MaxItems and
   * Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.ListInstanceProfilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceProfiles(
    request: InstanceProfileApi.ListInstanceProfilesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.ListInstanceProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListInstanceProfiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListInstanceProfilesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.ListInstanceProfilesError,
      },
      options,
    );
  }

  /**
   * List Instance Profiles For Role
   *
   * @remarks
   * Lists the instance profiles that have the specified associated IAM role. If there are none, the
   * operation returns an empty list. For more information about instance profiles, go to Using
   * instance profiles in the IAM User Guide. You can paginate the results using the MaxItems and
   * Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.ListInstanceProfilesForRoleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceProfilesForRole(
    request: InstanceProfileApi.ListInstanceProfilesForRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.ListInstanceProfilesForRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListInstanceProfilesForRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListInstanceProfilesForRoleRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.ListInstanceProfilesForRoleError,
      },
      options,
    );
  }

  /**
   * Tag Instance Profile
   *
   * @remarks
   * Adds one or more tags to an IAM instance profile. If a tag with the same key name already
   * exists, then that tag is overwritten with the new value. Each tag consists of a key name and an
   * associated value. By assigning tags to your resources, you can do the following: Administrative
   * grouping and discovery - Attach tags to resources to aid in organization and search. For
   * example, you could search for all resources with the key name Project and the value
   * MyImportantProject. Or search for all resources with the key name Cost Center and the value
   * 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use
   * tags to restrict access to only an IAM instance profile that has a specified tag attached. For
   * examples of policies that show how to use tags to control access, see Control access using IAM
   * tags in the IAM User Guide. If any one of the tags is invalid or if you exceed the allowed
   * maximum number of tags, then the entire request fails and the resource is not created. For more
   * information about tagging, see Tagging IAM resources in the IAM User Guide. Amazon Web Services
   * always interprets the tag Value as a single string. If you need to store an array, y
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.TagInstanceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagInstanceProfile(
    request: InstanceProfileApi.TagInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.TagInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagInstanceProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.TagInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Untag Instance Profile
   *
   * @remarks
   * Removes the specified tags from the IAM instance profile. For more information about tagging,
   * see Tagging IAM resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.UntagInstanceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagInstanceProfile(
    request: InstanceProfileApi.UntagInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.UntagInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagInstanceProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.UntagInstanceProfileError,
      },
      options,
    );
  }
}

export namespace InstanceProfileApi {
  export type CreateInstanceProfileRequestParams = {
    body2: ActionCreateInstanceProfileRequest;
  };

  export class CreateInstanceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceProfileRequestParams = {
    body2: ActionDeleteInstanceProfileRequest;
  };

  export class DeleteInstanceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceProfileRequestParams = {
    body2: ActionGetInstanceProfileRequest;
  };

  export class GetInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceProfileError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListInstanceProfilesRequestParams = {
    body2: ActionListInstanceProfilesRequest;
  };

  export class ListInstanceProfilesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceProfilesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListInstanceProfilesForRoleRequestParams = {
    body2: ActionListInstanceProfilesForRoleRequest;
  };

  export class ListInstanceProfilesForRoleError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceProfilesForRoleError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagInstanceProfileRequestParams = {
    body2: ActionTagInstanceProfileRequest;
  };

  export class TagInstanceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagInstanceProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagInstanceProfileRequestParams = {
    body2: ActionUntagInstanceProfileRequest;
  };

  export class UntagInstanceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagInstanceProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
