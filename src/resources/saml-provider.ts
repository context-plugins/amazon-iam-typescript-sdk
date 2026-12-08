import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateSamlProviderRequestSchema,
  type ActionCreateSamlProviderRequest,
} from "../models/action-create-saml-provider-request.js";
import {
  actionDeleteSamlProviderRequestSchema,
  type ActionDeleteSamlProviderRequest,
} from "../models/action-delete-saml-provider-request.js";
import {
  actionGetSamlProviderRequestSchema,
  type ActionGetSamlProviderRequest,
} from "../models/action-get-saml-provider-request.js";
import {
  actionListSamlProvidersRequestSchema,
  type ActionListSamlProvidersRequest,
} from "../models/action-list-saml-providers-request.js";
import {
  actionTagSamlProviderRequestSchema,
  type ActionTagSamlProviderRequest,
} from "../models/action-tag-saml-provider-request.js";
import {
  actionUntagSamlProviderRequestSchema,
  type ActionUntagSamlProviderRequest,
} from "../models/action-untag-saml-provider-request.js";
import {
  actionUpdateSamlProviderRequestSchema,
  type ActionUpdateSamlProviderRequest,
} from "../models/action-update-saml-provider-request.js";
import type { Servers } from "../servers.js";

export class SamlProvider {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create SAMLProvider
   *
   * @remarks
   * Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. The
   * SAML provider resource that you create with this operation can be used as a principal in an IAM
   * role's trust policy. Such a policy can enable federated users who sign in using the SAML IdP to
   * assume the role. You can create an IAM role that supports Web-based single sign-on (SSO) to the
   * Amazon Web Services Management Console or one that supports API access to Amazon Web Services.
   * When you create the SAML provider resource, you upload a SAML metadata document that you get
   * from your IdP. That document includes the issuer's name, expiration information, and keys that
   * can be used to validate the SAML authentication response (assertions) that the IdP sends. You
   * must generate the metadata document using the identity management software that is used as your
   * organization's IdP. This operation requires Signature Version 4. For more information, see
   * Enabling SAML 2.0 federated users to access the Amazon Web Services Management Console and
   * About SAML 2.0-based federation in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.CreateSamlProviderError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSamlProvider(
    request: SamlProvider.CreateSamlProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.CreateSamlProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateSAMLProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateSamlProviderRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.CreateSamlProviderError,
      },
      options,
    );
  }

  /**
   * Delete SAMLProvider
   *
   * @remarks
   * Deletes a SAML provider resource in IAM. Deleting the provider resource from IAM does not
   * update any roles that reference the SAML provider resource's ARN as a principal in their trust
   * policies. Any attempt to assume a role that references a non-existent provider resource ARN
   * fails. This operation requires Signature Version 4.
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.DeleteSamlProviderError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSamlProvider(
    request: SamlProvider.DeleteSamlProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.DeleteSamlProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSAMLProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteSamlProviderRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.DeleteSamlProviderError,
      },
      options,
    );
  }

  /**
   * Get SAMLProvider
   *
   * @remarks
   * Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource
   * object was created or updated. This operation requires Signature Version 4.
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.GetSamlProviderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSamlProvider(
    request: SamlProvider.GetSamlProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.GetSamlProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetSAMLProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetSamlProviderRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.GetSamlProviderError,
      },
      options,
    );
  }

  /**
   * List SAMLProviders
   *
   * @remarks
   * Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing
   * operations return a subset of the available attributes for the resource. For example, this
   * operation does not return tags, even though they are an attribute of the returned object. To
   * view all of the information for a SAML provider, see GetSAMLProvider. This operation requires
   * Signature Version 4.
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.ListSamlProvidersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSamlProviders(
    request: SamlProvider.ListSamlProvidersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.ListSamlProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListSAMLProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListSamlProvidersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.ListSamlProvidersError,
      },
      options,
    );
  }

  /**
   * Tag SAMLProvider
   *
   * @remarks
   * Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For
   * more information about these providers, see About SAML 2.0-based federation . If a tag with the
   * same key name already exists, then that tag is overwritten with the new value. A tag consists
   * of a key name and an associated value. By assigning tags to your resources, you can do the
   * following: Administrative grouping and discovery - Attach tags to resources to aid in
   * organization and search. For example, you could search for all resources with the key name
   * Project and the value MyImportantProject. Or search for all resources with the key name Cost
   * Center and the value 41200. Access control - Include tags in IAM user-based and resource-based
   * policies. You can use tags to restrict access to only a SAML identity provider that has a
   * specified tag attached. For examples of policies that show how to use tags to control access,
   * see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or
   * if you exceed the allowed maximum number of tags, then the entire request fails and the
   * resource is not created. For more information about tagging, see Tagging IAM resources in the
   * IA
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.TagSamlProviderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagSamlProvider(
    request: SamlProvider.TagSamlProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.TagSamlProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TagSAMLProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTagSamlProviderRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.TagSamlProviderError,
      },
      options,
    );
  }

  /**
   * Untag SAMLProvider
   *
   * @remarks
   * Removes the specified tags from the specified Security Assertion Markup Language (SAML)
   * identity provider in IAM. For more information about these providers, see About web identity
   * federation. For more information about tagging, see Tagging IAM resources in the IAM User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.UntagSamlProviderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagSamlProvider(
    request: SamlProvider.UntagSamlProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.UntagSamlProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UntagSAMLProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUntagSamlProviderRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.UntagSamlProviderError,
      },
      options,
    );
  }

  /**
   * Update SAMLProvider
   *
   * @remarks
   * Updates the metadata document, SAML encryption settings, and private keys for an existing SAML
   * provider. To rotate private keys, add your new private key and then remove the old key in a
   * separate request.
   *
   * @returns Success
   *
   * @throws {@link SamlProvider.UpdateSamlProviderError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSamlProvider(
    request: SamlProvider.UpdateSamlProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SamlProvider.UpdateSamlProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateSAMLProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateSamlProviderRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SamlProvider.UpdateSamlProviderError,
      },
      options,
    );
  }
}

export namespace SamlProvider {
  export type CreateSamlProviderRequestParams = {
    body2: ActionCreateSamlProviderRequest;
  };

  export class CreateSamlProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSamlProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSamlProviderRequestParams = {
    body2: ActionDeleteSamlProviderRequest;
  };

  export class DeleteSamlProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSamlProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetSamlProviderRequestParams = {
    body2: ActionGetSamlProviderRequest;
  };

  export class GetSamlProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSamlProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSamlProvidersRequest = {
    body2: ActionListSamlProvidersRequest;
  };

  export class ListSamlProvidersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSamlProvidersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagSamlProviderRequestParams = {
    body2: ActionTagSamlProviderRequest;
  };

  export class TagSamlProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagSamlProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagSamlProviderRequestParams = {
    body2: ActionUntagSamlProviderRequest;
  };

  export class UntagSamlProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagSamlProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSamlProviderRequestParams = {
    body2: ActionUpdateSamlProviderRequest;
  };

  export class UpdateSamlProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSamlProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
