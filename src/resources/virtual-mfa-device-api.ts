import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVirtualMfaDeviceRequestSchema,
  type ActionCreateVirtualMfaDeviceRequest,
} from "../models/action-create-virtual-mfa-device-request.js";
import {
  actionDeleteVirtualMfaDeviceRequestSchema,
  type ActionDeleteVirtualMfaDeviceRequest,
} from "../models/action-delete-virtual-mfa-device-request.js";
import {
  actionListVirtualMfaDevicesRequestSchema,
  type ActionListVirtualMfaDevicesRequest,
} from "../models/action-list-virtual-mfa-devices-request.js";
import type { Servers } from "../servers.js";

export class VirtualMfaDeviceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Virtual MFADevice
   *
   * @remarks
   * Creates a new virtual MFA device for the Amazon Web Services account. After creating the
   * virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information
   * about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM
   * User Guide. For information about the maximum number of MFA devices you can create, see IAM and
   * STS quotas in the IAM User Guide. The seed information contained in the QR code and the Base32
   * string should be treated like any other secret access information. In other words, protect the
   * seed information as you would your Amazon Web Services access keys or your passwords. After you
   * provision your virtual device, you should ensure that the information is destroyed following
   * secure procedures.
   *
   * @returns Success
   *
   * @throws {@link VirtualMfaDeviceApi.CreateVirtualMfaDeviceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVirtualMfaDevice(
    request: VirtualMfaDeviceApi.CreateVirtualMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VirtualMfaDeviceApi.CreateVirtualMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVirtualMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVirtualMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: VirtualMfaDeviceApi.CreateVirtualMfaDeviceError,
      },
      options,
    );
  }

  /**
   * Delete Virtual MFADevice
   *
   * @remarks
   * Deletes a virtual MFA device. You must deactivate a user's virtual MFA device before you can
   * delete it. For information about deactivating MFA devices, see DeactivateMFADevice.
   *
   * @returns Success
   *
   * @throws {@link VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVirtualMfaDevice(
    request: VirtualMfaDeviceApi.DeleteVirtualMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVirtualMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVirtualMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError,
      },
      options,
    );
  }

  /**
   * List Virtual MFADevices
   *
   * @remarks
   * Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status.
   * If you do not specify an assignment status, the operation returns a list of all virtual MFA
   * devices. Assignment status can be Assigned, Unassigned, or Any. IAM resource-listing operations
   * return a subset of the available attributes for the resource. For example, this operation does
   * not return tags, even though they are an attribute of the returned object. To view tag
   * information for a virtual MFA device, see ListMFADeviceTags. You can paginate the results using
   * the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listVirtualMfaDevices(
    request: VirtualMfaDeviceApi.ListVirtualMfaDevicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListVirtualMFADevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListVirtualMfaDevicesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace VirtualMfaDeviceApi {
  export type CreateVirtualMfaDeviceRequestParams = {
    body2: ActionCreateVirtualMfaDeviceRequest;
  };

  export class CreateVirtualMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVirtualMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVirtualMfaDeviceRequestParams = {
    body2: ActionDeleteVirtualMfaDeviceRequest;
  };

  export class DeleteVirtualMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVirtualMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListVirtualMfaDevicesRequestParams = {
    body2: ActionListVirtualMfaDevicesRequest;
  };
}
