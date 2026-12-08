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
  actionCreateGroupRequestSchema,
  type ActionCreateGroupRequest,
} from "../models/action-create-group-request.js";
import {
  actionDeleteGroupRequestSchema,
  type ActionDeleteGroupRequest,
} from "../models/action-delete-group-request.js";
import {
  actionGetGroupRequestSchema,
  type ActionGetGroupRequest,
} from "../models/action-get-group-request.js";
import {
  actionListGroupsForUserRequestSchema,
  type ActionListGroupsForUserRequest,
} from "../models/action-list-groups-for-user-request.js";
import {
  actionListGroupsRequestSchema,
  type ActionListGroupsRequest,
} from "../models/action-list-groups-request.js";
import {
  actionRemoveUserFromGroupRequestSchema,
  type ActionRemoveUserFromGroupRequest,
} from "../models/action-remove-user-from-group-request.js";
import {
  actionUpdateGroupRequestSchema,
  type ActionUpdateGroupRequest,
} from "../models/action-update-group-request.js";
import type { Servers } from "../servers.js";

export class Groups {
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
   * @throws {@link Groups.AddUserToGroupError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addUserToGroup(
    request: Groups.AddUserToGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.AddUserToGroupError> {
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
        errorFactory: Groups.AddUserToGroupError,
      },
      options,
    );
  }

  /**
   * Create Group
   *
   * @remarks
   * Creates a new group. For information about the number of groups you can create, see IAM and STS
   * quotas in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Groups.CreateGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGroup(
    request: Groups.CreateGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.CreateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Groups.CreateGroupError,
      },
      options,
    );
  }

  /**
   * Delete Group
   *
   * @remarks
   * Deletes the specified IAM group. The group must not contain any users or have any attached
   * policies.
   *
   * @returns Success
   *
   * @throws {@link Groups.DeleteGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGroup(
    request: Groups.DeleteGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.DeleteGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Groups.DeleteGroupError,
      },
      options,
    );
  }

  /**
   * Get Group
   *
   * @remarks
   * Returns a list of IAM users that are in the specified IAM group. You can paginate the results
   * using the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Groups.GetGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGroup(
    request: Groups.GetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.GetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Groups.GetGroupError,
      },
      options,
    );
  }

  /**
   * List Groups
   *
   * @remarks
   * Lists the IAM groups that have the specified path prefix. You can paginate the results using
   * the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Groups.ListGroupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGroups(
    request: Groups.ListGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.ListGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListGroupsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Groups.ListGroupsError,
      },
      options,
    );
  }

  /**
   * List Groups For User
   *
   * @remarks
   * Lists the IAM groups that the specified IAM user belongs to. You can paginate the results using
   * the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Groups.ListGroupsForUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGroupsForUser(
    request: Groups.ListGroupsForUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.ListGroupsForUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListGroupsForUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListGroupsForUserRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Groups.ListGroupsForUserError,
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
   * @throws {@link Groups.RemoveUserFromGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeUserFromGroup(
    request: Groups.RemoveUserFromGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.RemoveUserFromGroupError> {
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
        errorFactory: Groups.RemoveUserFromGroupError,
      },
      options,
    );
  }

  /**
   * Update Group
   *
   * @remarks
   * Updates the name and/or the path of the specified IAM group. You should understand the
   * implications of changing a group's path or name. For more information, see Renaming users and
   * groups in the IAM User Guide. The person making the request (the principal), must have
   * permission to change the role group with the old name and the new name. For example, to change
   * the group named Managers to MGRs, the principal must have a policy that allows them to update
   * both groups. If the principal has permission to update the Managers group, but not the MGRs
   * group, then the update fails. For more information about permissions, see Access management.
   *
   * @returns Success
   *
   * @throws {@link Groups.UpdateGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGroup(
    request: Groups.UpdateGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Groups.UpdateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Groups.UpdateGroupError,
      },
      options,
    );
  }
}

export namespace Groups {
  export type AddUserToGroupRequestParams = {
    body2: ActionAddUserToGroupRequest;
  };

  export class AddUserToGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddUserToGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateGroupRequestParams = {
    body2: ActionCreateGroupRequest;
  };

  export class CreateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGroupRequestParams = {
    body2: ActionDeleteGroupRequest;
  };

  export class DeleteGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetGroupRequestParams = {
    body2: ActionGetGroupRequest;
  };

  export class GetGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupsRequestParams = {
    body2: ActionListGroupsRequest;
  };

  export class ListGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupsForUserRequestParams = {
    body2: ActionListGroupsForUserRequest;
  };

  export class ListGroupsForUserError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsForUserError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveUserFromGroupRequestParams = {
    body2: ActionRemoveUserFromGroupRequest;
  };

  export class RemoveUserFromGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveUserFromGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGroupRequestParams = {
    body2: ActionUpdateGroupRequest;
  };

  export class UpdateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
