import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateOpenIdConnectProviderRequestSchema,
  type ActionCreateOpenIdConnectProviderRequest,
} from "../models/action-create-open-id-connect-provider-request.js";
import {
  actionDeleteOpenIdConnectProviderRequestSchema,
  type ActionDeleteOpenIdConnectProviderRequest,
} from "../models/action-delete-open-id-connect-provider-request.js";
import {
  actionGetOpenIdConnectProviderRequestSchema,
  type ActionGetOpenIdConnectProviderRequest,
} from "../models/action-get-open-id-connect-provider-request.js";
import {
  actionListOpenIdConnectProvidersRequestSchema,
  type ActionListOpenIdConnectProvidersRequest,
} from "../models/action-list-open-id-connect-providers-request.js";
import {
  actionTagOpenIdConnectProviderRequestSchema,
  type ActionTagOpenIdConnectProviderRequest,
} from "../models/action-tag-open-id-connect-provider-request.js";
import {
  actionUntagOpenIdConnectProviderRequestSchema,
  type ActionUntagOpenIdConnectProviderRequest,
} from "../models/action-untag-open-id-connect-provider-request.js";
import type { Servers } from "../servers.js";

export class OpenIdConnectProvider {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Open IDConnect Provider
   *
   * @remarks
   * Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect
   * (OIDC). The OIDC provider that you create with this operation can be used as a principal in a
   * role's trust policy. Such a policy establishes a trust relationship between Amazon Web Services
   * and the OIDC provider. If you are using an OIDC identity provider from Google, Facebook, or
   * Amazon Cognito, you don't need to create a separate IAM identity provider. These OIDC identity
   * providers are already built-in to Amazon Web Services and are available for your use. Instead,
   * you can move directly to creating new roles using your identity provider. To learn more, see
   * Creating a role for web identity or OpenID connect federation in the IAM User Guide. When you
   * create the IAM OIDC provider, you specify the following: The URL of the OIDC identity provider
   * (IdP) to trust A list of client IDs (also known as audiences) that identify the application or
   * applications allowed to authenticate using the OIDC provider A list of tags that are attached
   * to the specified IAM OIDC provider A list of thumbprints of one or more server certificates
   * that the IdP uses You get all of this information from the OIDC IdP you wan
   *
   * @returns Success
   *
   * @throws {@link OpenIdConnectProvider.CreateOpenIdConnectProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOpenIdConnectProvider(
    request: OpenIdConnectProvider.CreateOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OpenIdConnectProvider.CreateOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateOpenIDConnectProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateOpenIdConnectProviderRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: OpenIdConnectProvider.CreateOpenIdConnectProviderError,
      },
      options,
    );
  }

  /**
   * Delete Open IDConnect Provider
   *
   * @remarks
   * Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Deleting an IAM OIDC
   * provider resource does not update any roles that reference the provider as a principal in their
   * trust policies. Any attempt to assume a role that references a deleted provider fails. This
   * operation is idempotent; it does not fail or return an error if you call the operation for a
   * provider that does not exist.
   *
   * @returns Success
   *
   * @throws {@link OpenIdConnectProvider.DeleteOpenIdConnectProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOpenIdConnectProvider(
    request: OpenIdConnectProvider.DeleteOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OpenIdConnectProvider.DeleteOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteOpenIDConnectProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteOpenIdConnectProviderRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: OpenIdConnectProvider.DeleteOpenIdConnectProviderError,
      },
      options,
    );
  }

  /**
   * Get Open IDConnect Provider
   *
   * @remarks
   * Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.
   *
   * @returns Success
   *
   * @throws {@link OpenIdConnectProvider.GetOpenIdConnectProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOpenIdConnectProvider(
    request: OpenIdConnectProvider.GetOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OpenIdConnectProvider.GetOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetOpenIDConnectProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetOpenIdConnectProviderRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: OpenIdConnectProvider.GetOpenIdConnectProviderError,
      },
      options,
    );
  }

  /**
   * List Open IDConnect Providers
   *
   * @remarks
   * Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the
   * Amazon Web Services account. IAM resource-listing operations return a subset of the available
   * attributes for the resource. For example, this operation does not return tags, even though they
   * are an attribute of the returned object. To view all of the information for an OIDC provider,
   * see GetOpenIDConnectProvider.
   *
   * @returns Success
   *
   * @throws {@link OpenIdConnectProvider.ListOpenIdConnectProvidersError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOpenIdConnectProviders(
    request: OpenIdConnectProvider.ListOpenIdConnectProvidersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, OpenIdConnectProvider.ListOpenIdConnectProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListOpenIDConnectProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListOpenIdConnectProvidersRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: OpenIdConnectProvider.ListOpenIdConnectProvidersError,
      },
      options,
    );
  }

  /**
   * Tag Open IDConnect Provider
   *
   * @remarks
   * Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more
   * information about these providers, see About web identity federation. If a tag with the same
   * key name already exists, then that tag is overwritten with the new value. A tag consists of a
   * key name and an associated value. By assigning tags to your resources, you can do the
   * following: Administrative grouping and discovery - Attach tags to resources to aid in
   * organization and search. For example, you could search for all resources with the key name
   * Project and the value MyImportantProject. Or search for all resources with the key name Cost
   * Center and the value 41200. Access control - Include tags in IAM identity-based and
   * resource-based policies. You can use tags to restrict access to only an OIDC provider that has
   * a specified tag attached. For examples of policies that show how to use tags to control access,
   * see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or
   * if you exceed the allowed maximum number of tags, then the entire request fails and the
   * resource is not created. For more information about tagging, see Tagging IAM resources in the
   * IAM User Guide. A
   *
   * @returns Success
   *
   * @throws {@link OpenIdConnectProvider.TagOpenIdConnectProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagOpenIdConnectProvider(
    request: OpenIdConnectProvider.TagOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OpenIdConnectProvider.TagOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagOpenIDConnectProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionTagOpenIdConnectProviderRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: OpenIdConnectProvider.TagOpenIdConnectProviderError,
      },
      options,
    );
  }

  /**
   * Untag Open IDConnect Provider
   *
   * @remarks
   * Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity
   * provider in IAM. For more information about OIDC providers, see About web identity federation.
   * For more information about tagging, see Tagging IAM resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link OpenIdConnectProvider.UntagOpenIdConnectProviderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagOpenIdConnectProvider(
    request: OpenIdConnectProvider.UntagOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, OpenIdConnectProvider.UntagOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagOpenIDConnectProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionUntagOpenIdConnectProviderRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: OpenIdConnectProvider.UntagOpenIdConnectProviderError,
      },
      options,
    );
  }
}

export namespace OpenIdConnectProvider {
  export type CreateOpenIdConnectProviderRequestParams = {
    body2: ActionCreateOpenIdConnectProviderRequest;
  };

  export class CreateOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOpenIdConnectProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteOpenIdConnectProviderRequestParams = {
    body2: ActionDeleteOpenIdConnectProviderRequest;
  };

  export class DeleteOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOpenIdConnectProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetOpenIdConnectProviderRequestParams = {
    body2: ActionGetOpenIdConnectProviderRequest;
  };

  export class GetOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOpenIdConnectProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListOpenIdConnectProvidersRequest = {
    body2: ActionListOpenIdConnectProvidersRequest;
  };

  export class ListOpenIdConnectProvidersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListOpenIdConnectProvidersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagOpenIdConnectProviderRequestParams = {
    body2: ActionTagOpenIdConnectProviderRequest;
  };

  export class TagOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagOpenIdConnectProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagOpenIdConnectProviderRequestParams = {
    body2: ActionUntagOpenIdConnectProviderRequest;
  };

  export class UntagOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagOpenIdConnectProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
