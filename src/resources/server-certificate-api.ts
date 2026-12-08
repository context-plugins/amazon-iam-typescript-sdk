import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteServerCertificateRequestSchema,
  type ActionDeleteServerCertificateRequest,
} from "../models/action-delete-server-certificate-request.js";
import {
  actionGetServerCertificateRequestSchema,
  type ActionGetServerCertificateRequest,
} from "../models/action-get-server-certificate-request.js";
import {
  actionListServerCertificatesRequestSchema,
  type ActionListServerCertificatesRequest,
} from "../models/action-list-server-certificates-request.js";
import {
  actionTagServerCertificateRequestSchema,
  type ActionTagServerCertificateRequest,
} from "../models/action-tag-server-certificate-request.js";
import {
  actionUntagServerCertificateRequestSchema,
  type ActionUntagServerCertificateRequest,
} from "../models/action-untag-server-certificate-request.js";
import {
  actionUpdateServerCertificateRequestSchema,
  type ActionUpdateServerCertificateRequest,
} from "../models/action-update-server-certificate-request.js";
import type { Servers } from "../servers.js";

export class ServerCertificateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Server Certificate
   *
   * @remarks
   * Deletes the specified server certificate. For more information about working with server
   * certificates, see Working with server certificates in the IAM User Guide. This topic also
   * includes a list of Amazon Web Services services that can use the server certificates that you
   * manage with IAM. If you are using a server certificate with Elastic Load Balancing, deleting
   * the certificate could have implications for your application. If Elastic Load Balancing doesn't
   * detect the deletion of bound certificates, it may continue to use the certificates. This could
   * cause Elastic Load Balancing to stop accepting traffic. We recommend that you remove the
   * reference to the certificate from Elastic Load Balancing before using this command to delete
   * the certificate. For more information, see DeleteLoadBalancerListeners in the Elastic Load
   * Balancing API Reference.
   *
   * @returns Success
   *
   * @throws {@link ServerCertificateApi.DeleteServerCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteServerCertificate(
    request: ServerCertificateApi.DeleteServerCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerCertificateApi.DeleteServerCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteServerCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteServerCertificateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServerCertificateApi.DeleteServerCertificateError,
      },
      options,
    );
  }

  /**
   * Get Server Certificate
   *
   * @remarks
   * Retrieves information about the specified server certificate stored in IAM. For more
   * information about working with server certificates, see Working with server certificates in the
   * IAM User Guide. This topic includes a list of Amazon Web Services services that can use the
   * server certificates that you manage with IAM.
   *
   * @returns Success
   *
   * @throws {@link ServerCertificateApi.GetServerCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServerCertificate(
    request: ServerCertificateApi.GetServerCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerCertificateApi.GetServerCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetServerCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetServerCertificateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServerCertificateApi.GetServerCertificateError,
      },
      options,
    );
  }

  /**
   * List Server Certificates
   *
   * @remarks
   * Lists the server certificates stored in IAM that have the specified path prefix. If none exist,
   * the operation returns an empty list. You can paginate the results using the MaxItems and Marker
   * parameters. For more information about working with server certificates, see Working with
   * server certificates in the IAM User Guide. This topic also includes a list of Amazon Web
   * Services services that can use the server certificates that you manage with IAM. IAM
   * resource-listing operations return a subset of the available attributes for the resource. For
   * example, this operation does not return tags, even though they are an attribute of the returned
   * object. To view all of the information for a servercertificate, see GetServerCertificate.
   *
   * @returns Success
   *
   * @throws {@link ServerCertificateApi.ListServerCertificatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServerCertificates(
    request: ServerCertificateApi.ListServerCertificatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerCertificateApi.ListServerCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListServerCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListServerCertificatesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServerCertificateApi.ListServerCertificatesError,
      },
      options,
    );
  }

  /**
   * Tag Server Certificate
   *
   * @remarks
   * Adds one or more tags to an IAM server certificate. If a tag with the same key name already
   * exists, then that tag is overwritten with the new value. For certificates in a Region supported
   * by Certificate Manager (ACM), we recommend that you don't use IAM server certificates. Instead,
   * use ACM to provision, manage, and deploy your server certificates. For more information about
   * IAM server certificates, Working with server certificates in the IAM User Guide. A tag consists
   * of a key name and an associated value. By assigning tags to your resources, you can do the
   * following: Administrative grouping and discovery - Attach tags to resources to aid in
   * organization and search. For example, you could search for all resources with the key name
   * Project and the value MyImportantProject. Or search for all resources with the key name Cost
   * Center and the value 41200. Access control - Include tags in IAM user-based and resource-based
   * policies. You can use tags to restrict access to only a server certificate that has a specified
   * tag attached. For examples of policies that show how to use tags to control access, see Control
   * access using IAM tags in the IAM User Guide. Cost allocation - Use tags to hel
   *
   * @returns Success
   *
   * @throws {@link ServerCertificateApi.TagServerCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagServerCertificate(
    request: ServerCertificateApi.TagServerCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerCertificateApi.TagServerCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagServerCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagServerCertificateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServerCertificateApi.TagServerCertificateError,
      },
      options,
    );
  }

  /**
   * Untag Server Certificate
   *
   * @remarks
   * Removes the specified tags from the IAM server certificate. For more information about tagging,
   * see Tagging IAM resources in the IAM User Guide. For certificates in a Region supported by
   * Certificate Manager (ACM), we recommend that you don't use IAM server certificates. Instead,
   * use ACM to provision, manage, and deploy your server certificates. For more information about
   * IAM server certificates, Working with server certificates in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ServerCertificateApi.UntagServerCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagServerCertificate(
    request: ServerCertificateApi.UntagServerCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerCertificateApi.UntagServerCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagServerCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagServerCertificateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServerCertificateApi.UntagServerCertificateError,
      },
      options,
    );
  }

  /**
   * Update Server Certificate
   *
   * @remarks
   * Updates the name and/or the path of the specified server certificate stored in IAM. For more
   * information about working with server certificates, see Working with server certificates in the
   * IAM User Guide. This topic also includes a list of Amazon Web Services services that can use
   * the server certificates that you manage with IAM. You should understand the implications of
   * changing a server certificate's path or name. For more information, see Renaming a server
   * certificate in the IAM User Guide. The person making the request (the principal), must have
   * permission to change the server certificate with the old name and the new name. For example, to
   * change the certificate named ProductionCert to ProdCert, the principal must have a policy that
   * allows them to update both certificates. If the principal has permission to update the
   * ProductionCert group, but not the ProdCert certificate, then the update fails. For more
   * information about permissions, see Access management in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ServerCertificateApi.UpdateServerCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateServerCertificate(
    request: ServerCertificateApi.UpdateServerCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ServerCertificateApi.UpdateServerCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateServerCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateServerCertificateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ServerCertificateApi.UpdateServerCertificateError,
      },
      options,
    );
  }
}

export namespace ServerCertificateApi {
  export type DeleteServerCertificateRequestParams = {
    body2: ActionDeleteServerCertificateRequest;
  };

  export class DeleteServerCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServerCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetServerCertificateRequestParams = {
    body2: ActionGetServerCertificateRequest;
  };

  export class GetServerCertificateError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetServerCertificateError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListServerCertificatesRequestParams = {
    body2: ActionListServerCertificatesRequest;
  };

  export class ListServerCertificatesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListServerCertificatesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagServerCertificateRequestParams = {
    body2: ActionTagServerCertificateRequest;
  };

  export class TagServerCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagServerCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagServerCertificateRequestParams = {
    body2: ActionUntagServerCertificateRequest;
  };

  export class UntagServerCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagServerCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateServerCertificateRequestParams = {
    body2: ActionUpdateServerCertificateRequest;
  };

  export class UpdateServerCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServerCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
