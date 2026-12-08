import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionEnableMfaDeviceRequestSchema,
  type ActionEnableMfaDeviceRequest,
} from "../models/action-enable-mfa-device-request.js";
import {
  actionGetMfaDeviceRequestSchema,
  type ActionGetMfaDeviceRequest,
} from "../models/action-get-mfa-device-request.js";
import {
  actionListMfaDevicesRequestSchema,
  type ActionListMfaDevicesRequest,
} from "../models/action-list-mfa-devices-request.js";
import {
  actionTagMfaDeviceRequestSchema,
  type ActionTagMfaDeviceRequest,
} from "../models/action-tag-mfa-device-request.js";
import {
  actionUntagMfaDeviceRequestSchema,
  type ActionUntagMfaDeviceRequest,
} from "../models/action-untag-mfa-device-request.js";
import type { Servers } from "../servers.js";

export class MfaDeviceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Enable MFADevice
   *
   * @remarks
   * Enables the specified MFA device and associates it with the specified IAM user. When enabled,
   * the MFA device is required for every subsequent login by the IAM user associated with the
   * device.
   *
   * @returns Success
   *
   * @throws {@link MfaDeviceApi.EnableMfaDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableMfaDevice(
    request: MfaDeviceApi.EnableMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MfaDeviceApi.EnableMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: MfaDeviceApi.EnableMfaDeviceError,
      },
      options,
    );
  }

  /**
   * Get MFADevice
   *
   * @remarks
   * Retrieves information about an MFA device for a specified user.
   *
   * @returns Success
   *
   * @throws {@link MfaDeviceApi.GetMfaDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMfaDevice(
    request: MfaDeviceApi.GetMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MfaDeviceApi.GetMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: MfaDeviceApi.GetMfaDeviceError,
      },
      options,
    );
  }

  /**
   * List MFADevices
   *
   * @remarks
   * Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this
   * operation lists all the MFA devices associated with the specified user. If you do not specify a
   * user name, IAM determines the user name implicitly based on the Amazon Web Services access key
   * ID signing the request for this operation. You can paginate the results using the MaxItems and
   * Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link MfaDeviceApi.ListMfaDevicesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMfaDevices(
    request: MfaDeviceApi.ListMfaDevicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MfaDeviceApi.ListMfaDevicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListMFADevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListMfaDevicesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: MfaDeviceApi.ListMfaDevicesError,
      },
      options,
    );
  }

  /**
   * Tag MFADevice
   *
   * @remarks
   * Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with
   * the same key name already exists, then that tag is overwritten with the new value. A tag
   * consists of a key name and an associated value. By assigning tags to your resources, you can do
   * the following: Administrative grouping and discovery - Attach tags to resources to aid in
   * organization and search. For example, you could search for all resources with the key name
   * Project and the value MyImportantProject. Or search for all resources with the key name Cost
   * Center and the value 41200. Access control - Include tags in IAM user-based and resource-based
   * policies. You can use tags to restrict access to only an IAM virtual MFA device that has a
   * specified tag attached. For examples of policies that show how to use tags to control access,
   * see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or
   * if you exceed the allowed maximum number of tags, then the entire request fails and the
   * resource is not created. For more information about tagging, see Tagging IAM resources in the
   * IAM User Guide. Amazon Web Services always interprets the tag Value as a single string. I
   *
   * @returns Success
   *
   * @throws {@link MfaDeviceApi.TagMfaDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagMfaDevice(
    request: MfaDeviceApi.TagMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MfaDeviceApi.TagMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: MfaDeviceApi.TagMfaDeviceError,
      },
      options,
    );
  }

  /**
   * Untag MFADevice
   *
   * @remarks
   * Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For
   * more information about tagging, see Tagging IAM resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link MfaDeviceApi.UntagMfaDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagMfaDevice(
    request: MfaDeviceApi.UntagMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, MfaDeviceApi.UntagMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: MfaDeviceApi.UntagMfaDeviceError,
      },
      options,
    );
  }
}

export namespace MfaDeviceApi {
  export type EnableMfaDeviceRequestParams = {
    body2: ActionEnableMfaDeviceRequest;
  };

  export class EnableMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetMfaDeviceRequestParams = {
    body2: ActionGetMfaDeviceRequest;
  };

  export class GetMfaDeviceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMfaDeviceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListMfaDevicesRequestParams = {
    body2: ActionListMfaDevicesRequest;
  };

  export class ListMfaDevicesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListMfaDevicesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagMfaDeviceRequestParams = {
    body2: ActionTagMfaDeviceRequest;
  };

  export class TagMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagMfaDeviceRequestParams = {
    body2: ActionUntagMfaDeviceRequest;
  };

  export class UntagMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
