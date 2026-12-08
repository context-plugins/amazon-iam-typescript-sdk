import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAddRoleToInstanceProfileRequestSchema,
  type ActionAddRoleToInstanceProfileRequest,
} from "../models/action-add-role-to-instance-profile-request.js";
import {
  actionAssumeRoleRequestSchema,
  type ActionAssumeRoleRequest,
} from "../models/action-assume-role-request.js";
import {
  actionCreateRoleRequestSchema,
  type ActionCreateRoleRequest,
} from "../models/action-create-role-request.js";
import {
  actionDeleteRoleRequestSchema,
  type ActionDeleteRoleRequest,
} from "../models/action-delete-role-request.js";
import { actionGetRoleRequestSchema, type ActionGetRoleRequest } from "../models/action-get-role-request.js";
import {
  actionListRolesRequestSchema,
  type ActionListRolesRequest,
} from "../models/action-list-roles-request.js";
import {
  actionRemoveRoleFromInstanceProfileRequestSchema,
  type ActionRemoveRoleFromInstanceProfileRequest,
} from "../models/action-remove-role-from-instance-profile-request.js";
import { actionTagRoleRequestSchema, type ActionTagRoleRequest } from "../models/action-tag-role-request.js";
import {
  actionUntagRoleRequestSchema,
  type ActionUntagRoleRequest,
} from "../models/action-untag-role-request.js";
import {
  actionUpdateRoleRequestSchema,
  type ActionUpdateRoleRequest,
} from "../models/action-update-role-request.js";
import type { Servers } from "../servers.js";

export class Roles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Role To Instance Profile
   *
   * @remarks
   * Adds the specified IAM role to the specified instance profile. An instance profile can contain
   * only one role, and this quota cannot be increased. You can remove the existing role and then
   * add a different role to an instance profile. You must then wait for the change to appear across
   * all of Amazon Web Services because of eventual consistency. To force the change, you must
   * disassociate the instance profile and then associate the instance profile, or you can stop your
   * instance and then restart it. The caller of this operation must be granted the PassRole
   * permission on the IAM role by a permissions policy. When using the iam:AssociatedResourceArn
   * condition in a policy to restrict the PassRole IAM action, special considerations apply if the
   * policy is intended to define access for the AddRoleToInstanceProfile action. In this case, you
   * cannot specify a Region or instance ID in the EC2 instance ARN. The ARN value must be
   * arn:aws:ec2:*:CallerAccountId:instance/*. Using any other ARN value may lead to unexpected
   * evaluation results. For more information about roles, see IAM roles in the IAM User Guide. For
   * more information about instance profiles, see Using instance profiles in the IAM User G
   *
   * @returns Success
   *
   * @throws {@link Roles.AddRoleToInstanceProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addRoleToInstanceProfile(
    request: Roles.AddRoleToInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.AddRoleToInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddRoleToInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAddRoleToInstanceProfileRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.AddRoleToInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Assume Role
   *
   * @remarks
   * Returns a set of temporary security credentials that you can use to access Amazon Web Services
   * resources. These temporary credentials consist of an access key ID, a secret access key, and a
   * security token. Typically, you use AssumeRole within your account or for cross-account access.
   * For a comparison of AssumeRole with other API operations that produce temporary credentials,
   * see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User
   * Guide. Permissions The temporary security credentials created by AssumeRole can be used to make
   * API calls to any Amazon Web Services service with the following exception: You cannot call the
   * Amazon Web Services STS GetFederationToken or GetSessionToken API operations. (Optional) You
   * can pass inline or managed session policies to this operation. You can pass a single JSON
   * policy document to use as an inline session policy. You can also specify up to 10 managed
   * policy Amazon Resource Names (ARNs) to use as managed session policies. The plaintext that you
   * use for both inline and managed session policies can't exceed 2,048 characters. Passing
   * policies to this operation returns new temporary credentials. The resulting session's
   *
   * @returns Success
   *
   * @throws {@link Roles.AssumeRole2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assumeRole2(
    request: Roles.AssumeRole2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.AssumeRole2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=AssumeRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssumeRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.AssumeRole2Error,
      },
      options,
    );
  }

  /**
   * Create Role
   *
   * @remarks
   * Creates a new role for your Amazon Web Services account. For more information about roles, see
   * IAM roles in the IAM User Guide. For information about quotas for role names and the number of
   * roles you can create, see IAM and STS quotas in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Roles.CreateRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRole(
    request: Roles.CreateRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.CreateRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.CreateRoleError,
      },
      options,
    );
  }

  /**
   * Delete Role
   *
   * @remarks
   * Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete
   * a role programmatically, you must delete the items attached to the role manually, or the
   * deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a
   * role, remove the following attached items: Inline policies (DeleteRolePolicy) Attached managed
   * policies (DetachRolePolicy) Instance profile (RemoveRoleFromInstanceProfile) Optional – Delete
   * instance profile after detaching from role for resource clean up (DeleteInstanceProfile) Make
   * sure that you do not have any Amazon EC2 instances running with the role you are about to
   * delete. Deleting a role or instance profile that is associated with a running instance will
   * break any applications running on the instance.
   *
   * @returns Success
   *
   * @throws {@link Roles.DeleteRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRole(
    request: Roles.DeleteRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.DeleteRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.DeleteRoleError,
      },
      options,
    );
  }

  /**
   * Get Role
   *
   * @remarks
   * Retrieves information about the specified role, including the role's path, GUID, ARN, and the
   * role's trust policy that grants permission to assume the role. For more information about
   * roles, see IAM roles in the IAM User Guide. Policies returned by this operation are URL-encoded
   * compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain
   * JSON text. For example, if you use Java, you can use the decode method of the
   * java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar
   * functionality, and some SDKs do this decoding automatically.
   *
   * @returns Success
   *
   * @throws {@link Roles.GetRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRole(
    request: Roles.GetRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.GetRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.GetRoleError,
      },
      options,
    );
  }

  /**
   * List Roles
   *
   * @remarks
   * Lists the IAM roles that have the specified path prefix. If there are none, the operation
   * returns an empty list. For more information about roles, see IAM roles in the IAM User Guide.
   * IAM resource-listing operations return a subset of the available attributes for the resource.
   * This operation does not return the following attributes, even though they are an attribute of
   * the returned object: PermissionsBoundary RoleLastUsed Tags To view all of the information for a
   * role, see GetRole. You can paginate the results using the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Roles.ListRolesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoles(
    request: Roles.ListRolesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.ListRolesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListRoles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListRolesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.ListRolesError,
      },
      options,
    );
  }

  /**
   * Remove Role From Instance Profile
   *
   * @remarks
   * Removes the specified IAM role from the specified Amazon EC2 instance profile. Make sure that
   * you do not have any Amazon EC2 instances running with the role you are about to remove from the
   * instance profile. Removing a role from an instance profile that is associated with a running
   * instance might break any applications running on the instance. For more information about
   * roles, see IAM roles in the IAM User Guide. For more information about instance profiles, see
   * Using instance profiles in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Roles.RemoveRoleFromInstanceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeRoleFromInstanceProfile(
    request: Roles.RemoveRoleFromInstanceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.RemoveRoleFromInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveRoleFromInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRemoveRoleFromInstanceProfileRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.RemoveRoleFromInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Tag Role
   *
   * @remarks
   * Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role.
   * If a tag with the same key name already exists, then that tag is overwritten with the new
   * value. A tag consists of a key name and an associated value. By assigning tags to your
   * resources, you can do the following: Administrative grouping and discovery - Attach tags to
   * resources to aid in organization and search. For example, you could search for all resources
   * with the key name Project and the value MyImportantProject. Or search for all resources with
   * the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based
   * and resource-based policies. You can use tags to restrict access to only an IAM role that has a
   * specified tag attached. You can also restrict access to only those resources that have a
   * certain tag attached. For examples of policies that show how to use tags to control access, see
   * Control access using IAM tags in the IAM User Guide. Cost allocation - Use tags to help track
   * which individuals and teams are using which Amazon Web Services resources. If any one of the
   * tags is invalid or if you exceed the allowed maximum number of tags, then the entire req
   *
   * @returns Success
   *
   * @throws {@link Roles.TagRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagRole(
    request: Roles.TagRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.TagRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.TagRoleError,
      },
      options,
    );
  }

  /**
   * Untag Role
   *
   * @remarks
   * Removes the specified tags from the role. For more information about tagging, see Tagging IAM
   * resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Roles.UntagRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagRole(
    request: Roles.UntagRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.UntagRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.UntagRoleError,
      },
      options,
    );
  }

  /**
   * Update Role
   *
   * @remarks
   * Updates the description or maximum session duration setting of a role.
   *
   * @returns Success
   *
   * @throws {@link Roles.UpdateRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRole(
    request: Roles.UpdateRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.UpdateRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.UpdateRoleError,
      },
      options,
    );
  }
}

export namespace Roles {
  export type AddRoleToInstanceProfileRequestParams = {
    body2: ActionAddRoleToInstanceProfileRequest;
  };

  export class AddRoleToInstanceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddRoleToInstanceProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type AssumeRole2Request = {
    body2: ActionAssumeRoleRequest;
  };

  export class AssumeRole2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssumeRole2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type CreateRoleRequestParams = {
    body2: ActionCreateRoleRequest;
  };

  export class CreateRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoleError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRoleRequestParams = {
    body2: ActionDeleteRoleRequest;
  };

  export class DeleteRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoleError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRoleRequestParams = {
    body2: ActionGetRoleRequest;
  };

  export class GetRoleError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRoleError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListRolesRequestParams = {
    body2: ActionListRolesRequest;
  };

  export class ListRolesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRolesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveRoleFromInstanceProfileRequestParams = {
    body2: ActionRemoveRoleFromInstanceProfileRequest;
  };

  export class RemoveRoleFromInstanceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveRoleFromInstanceProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagRoleRequestParams = {
    body2: ActionTagRoleRequest;
  };

  export class TagRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagRoleError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagRoleRequestParams = {
    body2: ActionUntagRoleRequest;
  };

  export class UntagRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagRoleError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRoleRequestParams = {
    body2: ActionUpdateRoleRequest;
  };

  export class UpdateRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoleError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
