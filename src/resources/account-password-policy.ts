import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteAccountPasswordPolicyRequestSchema,
  type ActionDeleteAccountPasswordPolicyRequest,
} from "../models/action-delete-account-password-policy-request.js";
import {
  actionGetAccountPasswordPolicyRequestSchema,
  type ActionGetAccountPasswordPolicyRequest,
} from "../models/action-get-account-password-policy-request.js";
import {
  actionUpdateAccountPasswordPolicyRequestSchema,
  type ActionUpdateAccountPasswordPolicyRequest,
} from "../models/action-update-account-password-policy-request.js";
import type { Servers } from "../servers.js";

export class AccountPasswordPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Account Password Policy
   *
   * @remarks
   * Deletes the password policy for the Amazon Web Services account. There are no parameters.
   *
   * @returns Success
   *
   * @throws {@link AccountPasswordPolicy.DeleteAccountPasswordPolicyError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccountPasswordPolicy(
    request: AccountPasswordPolicy.DeleteAccountPasswordPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountPasswordPolicy.DeleteAccountPasswordPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteAccountPasswordPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteAccountPasswordPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountPasswordPolicy.DeleteAccountPasswordPolicyError,
      },
      options,
    );
  }

  /**
   * Get Account Password Policy
   *
   * @remarks
   * Retrieves the password policy for the Amazon Web Services account. This tells you the
   * complexity requirements and mandatory rotation periods for the IAM user passwords in your
   * account. For more information about using a password policy, see Managing an IAM password
   * policy.
   *
   * @returns Success
   *
   * @throws {@link AccountPasswordPolicy.GetAccountPasswordPolicyError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountPasswordPolicy(
    request: AccountPasswordPolicy.GetAccountPasswordPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountPasswordPolicy.GetAccountPasswordPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAccountPasswordPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetAccountPasswordPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountPasswordPolicy.GetAccountPasswordPolicyError,
      },
      options,
    );
  }

  /**
   * Update Account Password Policy
   *
   * @remarks
   * Updates the password policy settings for the Amazon Web Services account. This operation does
   * not support partial updates. No parameters are required, but if you do not specify a parameter,
   * that parameter's value reverts to its default value. See the Request Parameters section for
   * each parameter's default value. Also note that some parameters do not allow the default
   * parameter to be explicitly set. Instead, to invoke the default value, do not include that
   * parameter when you invoke the operation. For more information about using a password policy,
   * see Managing an IAM password policy in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link AccountPasswordPolicy.UpdateAccountPasswordPolicyError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccountPasswordPolicy(
    request: AccountPasswordPolicy.UpdateAccountPasswordPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AccountPasswordPolicy.UpdateAccountPasswordPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateAccountPasswordPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionUpdateAccountPasswordPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AccountPasswordPolicy.UpdateAccountPasswordPolicyError,
      },
      options,
    );
  }
}

export namespace AccountPasswordPolicy {
  export type DeleteAccountPasswordPolicyRequest = {
    body2: ActionDeleteAccountPasswordPolicyRequest;
  };

  export class DeleteAccountPasswordPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountPasswordPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAccountPasswordPolicyRequest = {
    body2: ActionGetAccountPasswordPolicyRequest;
  };

  export class GetAccountPasswordPolicyError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountPasswordPolicyError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAccountPasswordPolicyRequestParams = {
    body2: ActionUpdateAccountPasswordPolicyRequest;
  };

  export class UpdateAccountPasswordPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccountPasswordPolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
