import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLoginProfileRequestSchema,
  type ActionCreateLoginProfileRequest,
} from "../models/action-create-login-profile-request.js";
import {
  actionDeleteLoginProfileRequestSchema,
  type ActionDeleteLoginProfileRequest,
} from "../models/action-delete-login-profile-request.js";
import {
  actionGetLoginProfileRequestSchema,
  type ActionGetLoginProfileRequest,
} from "../models/action-get-login-profile-request.js";
import {
  actionUpdateLoginProfileRequestSchema,
  type ActionUpdateLoginProfileRequest,
} from "../models/action-update-login-profile-request.js";
import type { Servers } from "../servers.js";

export class LoginProfileApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Login Profile
   *
   * @remarks
   * Creates a password for the specified IAM user. A password allows an IAM user to access Amazon
   * Web Services services through the Amazon Web Services Management Console. You can use the CLI,
   * the Amazon Web Services API, or the Users page in the IAM console to create a password for any
   * IAM user. Use ChangePassword to update your own existing password in the My Security
   * Credentials page in the Amazon Web Services Management Console. For more information about
   * managing passwords, see Managing passwords in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link LoginProfileApi.CreateLoginProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLoginProfile(
    request: LoginProfileApi.CreateLoginProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoginProfileApi.CreateLoginProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLoginProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateLoginProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoginProfileApi.CreateLoginProfileError,
      },
      options,
    );
  }

  /**
   * Delete Login Profile
   *
   * @remarks
   * Deletes the password for the specified IAM user or root user, For more information, see
   * Managing passwords for IAM users. You can use the CLI, the Amazon Web Services API, or the
   * Users page in the IAM console to delete a password for any IAM user. You can use ChangePassword
   * to update, but not delete, your own password in the My Security Credentials page in the Amazon
   * Web Services Management Console. Deleting a user's password does not prevent a user from
   * accessing Amazon Web Services through the command line interface or the API. To prevent all
   * user access, you must also either make any access keys inactive or delete them. For more
   * information about making keys inactive or deleting them, see UpdateAccessKey and
   * DeleteAccessKey.
   *
   * @returns Success
   *
   * @throws {@link LoginProfileApi.DeleteLoginProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLoginProfile(
    request: LoginProfileApi.DeleteLoginProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoginProfileApi.DeleteLoginProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLoginProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteLoginProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoginProfileApi.DeleteLoginProfileError,
      },
      options,
    );
  }

  /**
   * Get Login Profile
   *
   * @remarks
   * Retrieves the user name for the specified IAM user. A login profile is created when you create
   * a password for the user to access the Amazon Web Services Management Console. If the user does
   * not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. If you
   * create an IAM user with access to the console, the CreateDate reflects the date you created the
   * initial password for the user. If you create an IAM user with programmatic access, and then
   * later add a password for the user to access the Amazon Web Services Management Console, the
   * CreateDate reflects the initial password creation date. A user with programmatic access does
   * not have a login profile unless you create a password for the user to access the Amazon Web
   * Services Management Console.
   *
   * @returns Success
   *
   * @throws {@link LoginProfileApi.GetLoginProfileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLoginProfile(
    request: LoginProfileApi.GetLoginProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoginProfileApi.GetLoginProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetLoginProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetLoginProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoginProfileApi.GetLoginProfileError,
      },
      options,
    );
  }

  /**
   * Update Login Profile
   *
   * @remarks
   * Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services
   * API, or the Users page in the IAM console to change the password for any IAM user. Use
   * ChangePassword to change your own password in the My Security Credentials page in the Amazon
   * Web Services Management Console. For more information about modifying passwords, see Managing
   * passwords in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link LoginProfileApi.UpdateLoginProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateLoginProfile(
    request: LoginProfileApi.UpdateLoginProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoginProfileApi.UpdateLoginProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateLoginProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateLoginProfileRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoginProfileApi.UpdateLoginProfileError,
      },
      options,
    );
  }
}

export namespace LoginProfileApi {
  export type CreateLoginProfileRequestParams = {
    body2: ActionCreateLoginProfileRequest;
  };

  export class CreateLoginProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoginProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLoginProfileRequestParams = {
    body2: ActionDeleteLoginProfileRequest;
  };

  export class DeleteLoginProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoginProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLoginProfileRequestParams = {
    body2: ActionGetLoginProfileRequest;
  };

  export class GetLoginProfileError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLoginProfileError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLoginProfileRequestParams = {
    body2: ActionUpdateLoginProfileRequest;
  };

  export class UpdateLoginProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLoginProfileError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
