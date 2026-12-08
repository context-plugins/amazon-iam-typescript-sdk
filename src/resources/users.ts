import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAddUserToGroupRequestSchema,
  type ActionAddUserToGroupRequest,
} from "../models/action-add-user-to-group-request.js";
import {
  actionCreateUserRequestSchema,
  type ActionCreateUserRequest,
} from "../models/action-create-user-request.js";
import {
  actionDeleteUserRequestSchema,
  type ActionDeleteUserRequest,
} from "../models/action-delete-user-request.js";
import { actionGetUserRequestSchema, type ActionGetUserRequest } from "../models/action-get-user-request.js";
import {
  actionListUsersRequestSchema,
  type ActionListUsersRequest,
} from "../models/action-list-users-request.js";
import {
  actionRemoveUserFromGroupRequestSchema,
  type ActionRemoveUserFromGroupRequest,
} from "../models/action-remove-user-from-group-request.js";
import { actionTagUserRequestSchema, type ActionTagUserRequest } from "../models/action-tag-user-request.js";
import {
  actionUntagUserRequestSchema,
  type ActionUntagUserRequest,
} from "../models/action-untag-user-request.js";
import {
  actionUpdateUserRequestSchema,
  type ActionUpdateUserRequest,
} from "../models/action-update-user-request.js";
import type { Servers } from "../servers.js";

export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add User To Group
   *
   * @remarks
   * Adds the specified user to the specified group.
   *
   * @returns Success
   *
   * @throws {@link Users.AddUserToGroup2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addUserToGroup2(
    request: Users.AddUserToGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.AddUserToGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddUserToGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAddUserToGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.AddUserToGroup2Error,
      },
      options,
    );
  }

  /**
   * Create User
   *
   * @remarks
   * Creates a new IAM user for your Amazon Web Services account. For information about quotas for
   * the number of IAM users you can create, see IAM and STS quotas in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Users.CreateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUser(
    request: Users.CreateUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.CreateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.CreateUserError,
      },
      options,
    );
  }

  /**
   * Delete User
   *
   * @remarks
   * Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you
   * delete a user programmatically, you must delete the items attached to the user manually, or the
   * deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a
   * user, remove the following items: Password (DeleteLoginProfile) Access keys (DeleteAccessKey)
   * Signing certificate (DeleteSigningCertificate) SSH public key (DeleteSSHPublicKey) Git
   * credentials (DeleteServiceSpecificCredential) Multi-factor authentication (MFA) device
   * (DeactivateMFADevice, DeleteVirtualMFADevice) Inline policies (DeleteUserPolicy) Attached
   * managed policies (DetachUserPolicy) Group memberships (RemoveUserFromGroup)
   *
   * @returns Success
   *
   * @throws {@link Users.DeleteUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUser(
    request: Users.DeleteUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.DeleteUserError,
      },
      options,
    );
  }

  /**
   * Get User
   *
   * @remarks
   * Retrieves information about the specified IAM user, including the user's creation date, path,
   * unique ID, and ARN. If you do not specify a user name, IAM determines the user name implicitly
   * based on the Amazon Web Services access key ID used to sign the request to this operation.
   *
   * @returns Success
   *
   * @throws {@link Users.GetUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUser(
    request: Users.GetUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.GetUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.GetUserError,
      },
      options,
    );
  }

  /**
   * List Users
   *
   * @remarks
   * Lists the IAM users that have the specified path prefix. If no path prefix is specified, the
   * operation returns all users in the Amazon Web Services account. If there are none, the
   * operation returns an empty list. IAM resource-listing operations return a subset of the
   * available attributes for the resource. This operation does not return the following attributes,
   * even though they are an attribute of the returned object: PermissionsBoundary Tags To view all
   * of the information for a user, see GetUser. You can paginate the results using the MaxItems and
   * Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Users.ListUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUsers(
    request: Users.ListUsersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.ListUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListUsers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListUsersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.ListUsersError,
      },
      options,
    );
  }

  /**
   * Remove User From Group
   *
   * @remarks
   * Removes the specified user from the specified group.
   *
   * @returns Success
   *
   * @throws {@link Users.RemoveUserFromGroup2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeUserFromGroup2(
    request: Users.RemoveUserFromGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.RemoveUserFromGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveUserFromGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRemoveUserFromGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.RemoveUserFromGroup2Error,
      },
      options,
    );
  }

  /**
   * Tag User
   *
   * @remarks
   * Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that
   * tag is overwritten with the new value. A tag consists of a key name and an associated value. By
   * assigning tags to your resources, you can do the following: Administrative grouping and
   * discovery - Attach tags to resources to aid in organization and search. For example, you could
   * search for all resources with the key name Project and the value MyImportantProject. Or search
   * for all resources with the key name Cost Center and the value 41200. Access control - Include
   * tags in IAM identity-based and resource-based policies. You can use tags to restrict access to
   * only an IAM requesting user that has a specified tag attached. You can also restrict access to
   * only those resources that have a certain tag attached. For examples of policies that show how
   * to use tags to control access, see Control access using IAM tags in the IAM User Guide. Cost
   * allocation - Use tags to help track which individuals and teams are using which Amazon Web
   * Services resources. If any one of the tags is invalid or if you exceed the allowed maximum
   * number of tags, then the entire request fails and the resource is not created
   *
   * @returns Success
   *
   * @throws {@link Users.TagUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagUser(
    request: Users.TagUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.TagUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.TagUserError,
      },
      options,
    );
  }

  /**
   * Untag User
   *
   * @remarks
   * Removes the specified tags from the user. For more information about tagging, see Tagging IAM
   * resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Users.UntagUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagUser(
    request: Users.UntagUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.UntagUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.UntagUserError,
      },
      options,
    );
  }

  /**
   * Update User
   *
   * @remarks
   * Updates the name and/or the path of the specified IAM user. You should understand the
   * implications of changing an IAM user's path or name. For more information, see Renaming an IAM
   * user and Renaming an IAM group in the IAM User Guide. To change a user name, the requester must
   * have appropriate permissions on both the source object and the target object. For example, to
   * change Bob to Robert, the entity making the request must have permission on Bob and Robert, or
   * must have permission on all (*). For more information about permissions, see Permissions and
   * policies.
   *
   * @returns Success
   *
   * @throws {@link Users.UpdateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUser(
    request: Users.UpdateUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Users.UpdateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Users.UpdateUserError,
      },
      options,
    );
  }
}

export namespace Users {
  export type AddUserToGroup2Request = {
    body2: ActionAddUserToGroupRequest;
  };

  export class AddUserToGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddUserToGroup2Error> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateUserRequestParams = {
    body2: ActionCreateUserRequest;
  };

  export class CreateUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserRequestParams = {
    body2: ActionDeleteUserRequest;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetUserRequestParams = {
    body2: ActionGetUserRequest;
  };

  export class GetUserError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetUserError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListUsersRequestParams = {
    body2: ActionListUsersRequest;
  };

  export class ListUsersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveUserFromGroup2Request = {
    body2: ActionRemoveUserFromGroupRequest;
  };

  export class RemoveUserFromGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveUserFromGroup2Error> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagUserRequestParams = {
    body2: ActionTagUserRequest;
  };

  export class TagUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagUserRequestParams = {
    body2: ActionUntagUserRequest;
  };

  export class UntagUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserRequestParams = {
    body2: ActionUpdateUserRequest;
  };

  export class UpdateUserError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
