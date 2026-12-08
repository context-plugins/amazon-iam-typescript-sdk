import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionGenerateServiceLastAccessedDetailsRequestSchema,
  type ActionGenerateServiceLastAccessedDetailsRequest,
} from "../models/action-generate-service-last-accessed-details-request.js";
import {
  actionGetServiceLastAccessedDetailsRequestSchema,
  type ActionGetServiceLastAccessedDetailsRequest,
} from "../models/action-get-service-last-accessed-details-request.js";
import {
  actionGetServiceLastAccessedDetailsWithEntitiesRequestSchema,
  type ActionGetServiceLastAccessedDetailsWithEntitiesRequest,
} from "../models/action-get-service-last-accessed-details-with-entities-request.js";
import type { Servers } from "../servers.js";

export class ServiceLastAccessedDetail {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Generate Service Last Accessed Details
   *
   * @remarks
   * Generates a report that includes details about when an IAM resource (user, group, role, or
   * policy) was last used in an attempt to access Amazon Web Services services. Recent activity
   * usually appears within four hours. IAM reports activity for at least the last 400 days, or less
   * if your Region began supporting this feature within the last year. For more information, see
   * Regions where data is tracked. For more information about services and actions for which action
   * last accessed information is displayed, see IAM action last accessed information services and
   * actions. The service last accessed data includes all attempts to access an Amazon Web Services
   * API, not just the successful ones. This includes all attempts that were made using the Amazon
   * Web Services Management Console, the Amazon Web Services API through any of the SDKs, or any of
   * the command line tools. An unexpected entry in the service last accessed data does not mean
   * that your account has been compromised, because the request might have been denied. Refer to
   * your CloudTrail logs as the authoritative source for information about all API calls and
   * whether they were successful or denied access. For more information, see Loggin
   *
   * @returns Success
   *
   * @throws {@link ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateServiceLastAccessedDetails(
    request: ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GenerateServiceLastAccessedDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGenerateServiceLastAccessedDetailsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError,
      },
      options,
    );
  }

  /**
   * Get Service Last Accessed Details
   *
   * @remarks
   * Retrieves a service last accessed report that was created using the
   * GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in
   * GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is
   * complete, you can retrieve the generated report. The report includes a list of Amazon Web
   * Services services that the resource (user, group, role, or managed policy) can access. Service
   * last accessed data does not use other policy types when determining whether a resource could
   * access a service. These other policy types include resource-based policies, access control
   * lists, Organizations policies, IAM permissions boundaries, and STS assume role policies. It
   * only applies permissions policy logic. For more about the evaluation of policy types, see
   * Evaluating policies in the IAM User Guide. For each service that the resource could access
   * using permissions policies, the operation returns details about the most recent access attempt.
   * If there was no attempt, the service is listed without details about the most recent attempt to
   * access the service. If the operation fails, the GetServiceLastAccessedDetails operation returns
   * the reason that it failed. Th
   *
   * @returns Success
   *
   * @throws {@link ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServiceLastAccessedDetails(
    request: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetServiceLastAccessedDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetServiceLastAccessedDetailsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError,
      },
      options,
    );
  }

  /**
   * Get Service Last Accessed Details With Entities
   *
   * @remarks
   * After you generate a group or policy report using the GenerateServiceLastAccessedDetails
   * operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This
   * operation retrieves the status of your report job and a list of entities that could have used
   * group or policy permissions to access the specified service. Group – For a group report, this
   * operation returns a list of users in the group that could have used the group’s policies in an
   * attempt to access the service. Policy – For a policy report, this operation returns a list of
   * entities (users or roles) that could have used the policy in an attempt to access the service.
   * You can also use this operation for user or role reports to retrieve details about those
   * entities. If the operation fails, the GetServiceLastAccessedDetailsWithEntities operation
   * returns the reason that it failed. By default, the list of associated entities is sorted by
   * date, with the most recent access listed first.
   *
   * @returns Success
   *
   * @throws {@link ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServiceLastAccessedDetailsWithEntities(
    request: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetServiceLastAccessedDetailsWithEntities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetServiceLastAccessedDetailsWithEntitiesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError,
      },
      options,
    );
  }
}

export namespace ServiceLastAccessedDetail {
  export type GenerateServiceLastAccessedDetailsRequestParams = {
    body2: ActionGenerateServiceLastAccessedDetailsRequest;
  };

  export class GenerateServiceLastAccessedDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GenerateServiceLastAccessedDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceLastAccessedDetailsRequestParams = {
    body2: ActionGetServiceLastAccessedDetailsRequest;
  };

  export class GetServiceLastAccessedDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceLastAccessedDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceLastAccessedDetailsWithEntitiesRequestParams = {
    body2: ActionGetServiceLastAccessedDetailsWithEntitiesRequest;
  };

  export class GetServiceLastAccessedDetailsWithEntitiesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceLastAccessedDetailsWithEntitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
