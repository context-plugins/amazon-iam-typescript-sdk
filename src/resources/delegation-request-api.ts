import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptDelegationRequestRequestSchema,
  type ActionAcceptDelegationRequestRequest,
} from "../models/action-accept-delegation-request-request.js";
import {
  actionAssociateDelegationRequestRequestSchema,
  type ActionAssociateDelegationRequestRequest,
} from "../models/action-associate-delegation-request-request.js";
import {
  actionCreateDelegationRequestRequestSchema,
  type ActionCreateDelegationRequestRequest,
} from "../models/action-create-delegation-request-request.js";
import {
  actionGetDelegationRequestRequestSchema,
  type ActionGetDelegationRequestRequest,
} from "../models/action-get-delegation-request-request.js";
import {
  actionListDelegationRequestsRequestSchema,
  type ActionListDelegationRequestsRequest,
} from "../models/action-list-delegation-requests-request.js";
import {
  actionRejectDelegationRequestRequestSchema,
  type ActionRejectDelegationRequestRequest,
} from "../models/action-reject-delegation-request-request.js";
import {
  actionUpdateDelegationRequestRequestSchema,
  type ActionUpdateDelegationRequestRequest,
} from "../models/action-update-delegation-request-request.js";
import type { Servers } from "../servers.js";

export class DelegationRequestApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Delegation Request
   *
   * @remarks
   * Accepts a delegation request, granting the requested temporary access. Once the delegation
   * request is accepted, it is eligible to send the exchange token to the partner. The
   * SendDelegationToken API has to be explicitly called to send the delegation token. At the time
   * of acceptance, IAM records the details and the state of the identity that called this API. This
   * is the identity that gets mapped to the delegated credential. An accepted request may be
   * rejected before the exchange token is sent to the partner.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.AcceptDelegationRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptDelegationRequest(
    request: DelegationRequestApi.AcceptDelegationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.AcceptDelegationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptDelegationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAcceptDelegationRequestRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.AcceptDelegationRequestError,
      },
      options,
    );
  }

  /**
   * Associate Delegation Request
   *
   * @remarks
   * Associates a delegation request with the current identity. If the partner that created the
   * delegation request has specified the owner account during creation, only an identity from that
   * owner account can call the AssociateDelegationRequest API for the specified delegation request.
   * Once the AssociateDelegationRequest API call is successful, the ARN of the current calling
   * identity will be stored as the ownerId of the request. If the partner that created the
   * delegation request has not specified the owner account during creation, any caller from any
   * account can call the AssociateDelegationRequest API for the delegation request. Once this API
   * call is successful, the ARN of the current calling identity will be stored as the ownerId and
   * the Amazon Web Services account ID of the current calling identity will be stored as the
   * ownerAccount of the request. For more details, see Managing Permissions for Delegation
   * Requests.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.AssociateDelegationRequestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateDelegationRequest(
    request: DelegationRequestApi.AssociateDelegationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.AssociateDelegationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateDelegationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateDelegationRequestRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.AssociateDelegationRequestError,
      },
      options,
    );
  }

  /**
   * Create Delegation Request
   *
   * @remarks
   * Creates an IAM delegation request for temporary access delegation. This API is not available
   * for general use. In order to use this API, a caller first need to go through an onboarding
   * process described in the partner onboarding documentation.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.CreateDelegationRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDelegationRequest(
    request: DelegationRequestApi.CreateDelegationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.CreateDelegationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDelegationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDelegationRequestRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.CreateDelegationRequestError,
      },
      options,
    );
  }

  /**
   * Get Delegation Request
   *
   * @remarks
   * Retrieves information about a specific delegation request. If a delegation request has no owner
   * or owner account, GetDelegationRequest for that delegation request can be called by any
   * account. If the owner account is assigned but there is no owner id, only identities within that
   * owner account can call GetDelegationRequest for the delegation request. Once the delegation
   * request is fully owned, the owner of the request gets a default permission to get that
   * delegation request. For more details, see Managing Permissions for Delegation Requests.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.GetDelegationRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDelegationRequest(
    request: DelegationRequestApi.GetDelegationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.GetDelegationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetDelegationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetDelegationRequestRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.GetDelegationRequestError,
      },
      options,
    );
  }

  /**
   * List Delegation Requests
   *
   * @remarks
   * Lists delegation requests based on the specified criteria. If a delegation request has no
   * owner, even if it is assigned to a specific account, it will not be part of the
   * ListDelegationRequests output for that account. For more details, see Managing Permissions for
   * Delegation Requests.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.ListDelegationRequestsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDelegationRequests(
    request: DelegationRequestApi.ListDelegationRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.ListDelegationRequestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListDelegationRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListDelegationRequestsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.ListDelegationRequestsError,
      },
      options,
    );
  }

  /**
   * Reject Delegation Request
   *
   * @remarks
   * Rejects a delegation request, denying the requested temporary access. Once a request is
   * rejected, it cannot be accepted or updated later. Rejected requests expire after 7 days. When
   * rejecting a request, an optional explanation can be added using the Notes request parameter.
   * For more details, see Managing Permissions for Delegation Requests.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.RejectDelegationRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectDelegationRequest(
    request: DelegationRequestApi.RejectDelegationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.RejectDelegationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectDelegationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRejectDelegationRequestRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.RejectDelegationRequestError,
      },
      options,
    );
  }

  /**
   * Update Delegation Request
   *
   * @remarks
   * Updates an existing delegation request with additional information. When the delegation request
   * is updated, it reaches the PENDING_APPROVAL state. Once a delegation request has an owner, that
   * owner gets a default permission to update the delegation request. For more details, see
   * Managing Permissions for Delegation Requests.
   *
   * @returns Success
   *
   * @throws {@link DelegationRequestApi.UpdateDelegationRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDelegationRequest(
    request: DelegationRequestApi.UpdateDelegationRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DelegationRequestApi.UpdateDelegationRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateDelegationRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateDelegationRequestRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DelegationRequestApi.UpdateDelegationRequestError,
      },
      options,
    );
  }
}

export namespace DelegationRequestApi {
  export type AcceptDelegationRequestRequestParams = {
    body2: ActionAcceptDelegationRequestRequest;
  };

  export class AcceptDelegationRequestError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptDelegationRequestError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssociateDelegationRequestRequestParams = {
    body2: ActionAssociateDelegationRequestRequest;
  };

  export class AssociateDelegationRequestError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateDelegationRequestError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateDelegationRequestRequestParams = {
    body2: ActionCreateDelegationRequestRequest;
  };

  export class CreateDelegationRequestError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDelegationRequestError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDelegationRequestRequestParams = {
    body2: ActionGetDelegationRequestRequest;
  };

  export class GetDelegationRequestError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDelegationRequestError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListDelegationRequestsRequestParams = {
    body2: ActionListDelegationRequestsRequest;
  };

  export class ListDelegationRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDelegationRequestsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RejectDelegationRequestRequestParams = {
    body2: ActionRejectDelegationRequestRequest;
  };

  export class RejectDelegationRequestError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectDelegationRequestError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDelegationRequestRequestParams = {
    body2: ActionUpdateDelegationRequestRequest;
  };

  export class UpdateDelegationRequestError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDelegationRequestError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
