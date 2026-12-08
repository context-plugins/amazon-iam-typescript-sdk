import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  actionAcquireRoleRequestSchema,
  type ActionAcquireRoleRequest,
} from "../models/action-acquire-role-request.js";
import {
  actionAddClientIdToOpenIdConnectProviderRequestSchema,
  type ActionAddClientIdToOpenIdConnectProviderRequest,
} from "../models/action-add-client-id-to-open-id-connect-provider-request.js";
import {
  actionAssumeRoleRequestSchema,
  type ActionAssumeRoleRequest,
} from "../models/action-assume-role-request.js";
import {
  actionAssumeRoleWithSamlRequestSchema,
  type ActionAssumeRoleWithSamlRequest,
} from "../models/action-assume-role-with-saml-request.js";
import {
  actionAssumeRoleWithWebIdentityRequestSchema,
  type ActionAssumeRoleWithWebIdentityRequest,
} from "../models/action-assume-role-with-web-identity-request.js";
import {
  actionAssumeRootRequestSchema,
  type ActionAssumeRootRequest,
} from "../models/action-assume-root-request.js";
import {
  actionChangePasswordRequestSchema,
  type ActionChangePasswordRequest,
} from "../models/action-change-password-request.js";
import {
  actionCreateAccountAliasRequestSchema,
  type ActionCreateAccountAliasRequest,
} from "../models/action-create-account-alias-request.js";
import {
  actionCreateServiceLinkedRoleRequestSchema,
  type ActionCreateServiceLinkedRoleRequest,
} from "../models/action-create-service-linked-role-request.js";
import {
  actionDeactivateMfaDeviceRequestSchema,
  type ActionDeactivateMfaDeviceRequest,
} from "../models/action-deactivate-mfa-device-request.js";
import {
  actionDecodeAuthorizationMessageRequestSchema,
  type ActionDecodeAuthorizationMessageRequest,
} from "../models/action-decode-authorization-message-request.js";
import {
  actionDeleteAccountAliasRequestSchema,
  type ActionDeleteAccountAliasRequest,
} from "../models/action-delete-account-alias-request.js";
import {
  actionDeleteRolePermissionsBoundaryRequestSchema,
  type ActionDeleteRolePermissionsBoundaryRequest,
} from "../models/action-delete-role-permissions-boundary-request.js";
import {
  actionDeleteServiceLinkedRoleRequestSchema,
  type ActionDeleteServiceLinkedRoleRequest,
} from "../models/action-delete-service-linked-role-request.js";
import {
  actionDeleteUserPermissionsBoundaryRequestSchema,
  type ActionDeleteUserPermissionsBoundaryRequest,
} from "../models/action-delete-user-permissions-boundary-request.js";
import {
  actionDisableOrganizationsRootCredentialsManagementRequestSchema,
  type ActionDisableOrganizationsRootCredentialsManagementRequest,
} from "../models/action-disable-organizations-root-credentials-management-request.js";
import {
  actionDisableOrganizationsRootSessionsRequestSchema,
  type ActionDisableOrganizationsRootSessionsRequest,
} from "../models/action-disable-organizations-root-sessions-request.js";
import {
  actionDisableOutboundWebIdentityFederationRequestSchema,
  type ActionDisableOutboundWebIdentityFederationRequest,
} from "../models/action-disable-outbound-web-identity-federation-request.js";
import {
  actionEnableOrganizationsRootCredentialsManagementRequestSchema,
  type ActionEnableOrganizationsRootCredentialsManagementRequest,
} from "../models/action-enable-organizations-root-credentials-management-request.js";
import {
  actionEnableOrganizationsRootSessionsRequestSchema,
  type ActionEnableOrganizationsRootSessionsRequest,
} from "../models/action-enable-organizations-root-sessions-request.js";
import {
  actionEnableOutboundWebIdentityFederationRequestSchema,
  type ActionEnableOutboundWebIdentityFederationRequest,
} from "../models/action-enable-outbound-web-identity-federation-request.js";
import {
  actionGenerateCredentialReportRequestSchema,
  type ActionGenerateCredentialReportRequest,
} from "../models/action-generate-credential-report-request.js";
import {
  actionGenerateOrganizationsAccessReportRequestSchema,
  type ActionGenerateOrganizationsAccessReportRequest,
} from "../models/action-generate-organizations-access-report-request.js";
import {
  actionGetAccessKeyInfoRequestSchema,
  type ActionGetAccessKeyInfoRequest,
} from "../models/action-get-access-key-info-request.js";
import {
  actionGetAccessKeyLastUsedRequestSchema,
  type ActionGetAccessKeyLastUsedRequest,
} from "../models/action-get-access-key-last-used-request.js";
import {
  actionGetAccountAuthorizationDetailsRequestSchema,
  type ActionGetAccountAuthorizationDetailsRequest,
} from "../models/action-get-account-authorization-details-request.js";
import {
  actionGetAccountPropertiesRequestSchema,
  type ActionGetAccountPropertiesRequest,
} from "../models/action-get-account-properties-request.js";
import {
  actionGetAccountSummaryRequestSchema,
  type ActionGetAccountSummaryRequest,
} from "../models/action-get-account-summary-request.js";
import {
  actionGetCallerIdentityRequestSchema,
  type ActionGetCallerIdentityRequest,
} from "../models/action-get-caller-identity-request.js";
import {
  actionGetContextKeysForCustomPolicyRequestSchema,
  type ActionGetContextKeysForCustomPolicyRequest,
} from "../models/action-get-context-keys-for-custom-policy-request.js";
import {
  actionGetContextKeysForPrincipalPolicyRequestSchema,
  type ActionGetContextKeysForPrincipalPolicyRequest,
} from "../models/action-get-context-keys-for-principal-policy-request.js";
import {
  actionGetCredentialReportRequestSchema,
  type ActionGetCredentialReportRequest,
} from "../models/action-get-credential-report-request.js";
import {
  actionGetDelegatedAccessTokenRequestSchema,
  type ActionGetDelegatedAccessTokenRequest,
} from "../models/action-get-delegated-access-token-request.js";
import {
  actionGetFederationTokenRequestSchema,
  type ActionGetFederationTokenRequest,
} from "../models/action-get-federation-token-request.js";
import {
  actionGetHumanReadableSummaryRequestSchema,
  type ActionGetHumanReadableSummaryRequest,
} from "../models/action-get-human-readable-summary-request.js";
import {
  actionGetOrganizationsAccessReportRequestSchema,
  type ActionGetOrganizationsAccessReportRequest,
} from "../models/action-get-organizations-access-report-request.js";
import {
  actionGetOutboundWebIdentityFederationInfoRequestSchema,
  type ActionGetOutboundWebIdentityFederationInfoRequest,
} from "../models/action-get-outbound-web-identity-federation-info-request.js";
import {
  actionGetRoleTemplateVersionRequestSchema,
  type ActionGetRoleTemplateVersionRequest,
} from "../models/action-get-role-template-version-request.js";
import {
  actionGetServiceLinkedRoleDeletionStatusRequestSchema,
  type ActionGetServiceLinkedRoleDeletionStatusRequest,
} from "../models/action-get-service-linked-role-deletion-status-request.js";
import {
  actionGetSessionTokenRequestSchema,
  type ActionGetSessionTokenRequest,
} from "../models/action-get-session-token-request.js";
import {
  actionGetWebIdentityTokenRequestSchema,
  type ActionGetWebIdentityTokenRequest,
} from "../models/action-get-web-identity-token-request.js";
import {
  actionListAccountAliasesRequestSchema,
  type ActionListAccountAliasesRequest,
} from "../models/action-list-account-aliases-request.js";
import {
  actionListAttachedGroupPoliciesRequestSchema,
  type ActionListAttachedGroupPoliciesRequest,
} from "../models/action-list-attached-group-policies-request.js";
import {
  actionListAttachedRolePoliciesRequestSchema,
  type ActionListAttachedRolePoliciesRequest,
} from "../models/action-list-attached-role-policies-request.js";
import {
  actionListAttachedUserPoliciesRequestSchema,
  type ActionListAttachedUserPoliciesRequest,
} from "../models/action-list-attached-user-policies-request.js";
import {
  actionListEntitiesForPolicyRequestSchema,
  type ActionListEntitiesForPolicyRequest,
} from "../models/action-list-entities-for-policy-request.js";
import {
  actionListInstanceProfileTagsRequestSchema,
  type ActionListInstanceProfileTagsRequest,
} from "../models/action-list-instance-profile-tags-request.js";
import {
  actionListMfaDeviceTagsRequestSchema,
  type ActionListMfaDeviceTagsRequest,
} from "../models/action-list-mfa-device-tags-request.js";
import {
  actionListOpenIdConnectProviderTagsRequestSchema,
  type ActionListOpenIdConnectProviderTagsRequest,
} from "../models/action-list-open-id-connect-provider-tags-request.js";
import {
  actionListOrganizationsFeaturesRequestSchema,
  type ActionListOrganizationsFeaturesRequest,
} from "../models/action-list-organizations-features-request.js";
import {
  actionListPoliciesGrantingServiceAccessRequestSchema,
  type ActionListPoliciesGrantingServiceAccessRequest,
} from "../models/action-list-policies-granting-service-access-request.js";
import {
  actionListPolicyTagsRequestSchema,
  type ActionListPolicyTagsRequest,
} from "../models/action-list-policy-tags-request.js";
import {
  actionListRoleTagsRequestSchema,
  type ActionListRoleTagsRequest,
} from "../models/action-list-role-tags-request.js";
import {
  actionListSamlProviderTagsRequestSchema,
  type ActionListSamlProviderTagsRequest,
} from "../models/action-list-saml-provider-tags-request.js";
import {
  actionListServerCertificateTagsRequestSchema,
  type ActionListServerCertificateTagsRequest,
} from "../models/action-list-server-certificate-tags-request.js";
import {
  actionListUserTagsRequestSchema,
  type ActionListUserTagsRequest,
} from "../models/action-list-user-tags-request.js";
import {
  actionPutAccountPropertiesRequestSchema,
  type ActionPutAccountPropertiesRequest,
} from "../models/action-put-account-properties-request.js";
import {
  actionPutRolePermissionsBoundaryRequestSchema,
  type ActionPutRolePermissionsBoundaryRequest,
} from "../models/action-put-role-permissions-boundary-request.js";
import {
  actionPutUserPermissionsBoundaryRequestSchema,
  type ActionPutUserPermissionsBoundaryRequest,
} from "../models/action-put-user-permissions-boundary-request.js";
import {
  actionRemoveClientIdFromOpenIdConnectProviderRequestSchema,
  type ActionRemoveClientIdFromOpenIdConnectProviderRequest,
} from "../models/action-remove-client-id-from-open-id-connect-provider-request.js";
import {
  actionResyncMfaDeviceRequestSchema,
  type ActionResyncMfaDeviceRequest,
} from "../models/action-resync-mfa-device-request.js";
import {
  actionSendDelegationTokenRequestSchema,
  type ActionSendDelegationTokenRequest,
} from "../models/action-send-delegation-token-request.js";
import {
  actionSetDefaultPolicyVersionRequestSchema,
  type ActionSetDefaultPolicyVersionRequest,
} from "../models/action-set-default-policy-version-request.js";
import {
  actionSetSecurityTokenServicePreferencesRequestSchema,
  type ActionSetSecurityTokenServicePreferencesRequest,
} from "../models/action-set-security-token-service-preferences-request.js";
import {
  actionSimulateCustomPolicyRequestSchema,
  type ActionSimulateCustomPolicyRequest,
} from "../models/action-simulate-custom-policy-request.js";
import {
  actionSimulatePrincipalPolicyRequestSchema,
  type ActionSimulatePrincipalPolicyRequest,
} from "../models/action-simulate-principal-policy-request.js";
import {
  actionUpdateAssumeRolePolicyRequestSchema,
  type ActionUpdateAssumeRolePolicyRequest,
} from "../models/action-update-assume-role-policy-request.js";
import {
  actionUpdateOpenIdConnectProviderThumbprintRequestSchema,
  type ActionUpdateOpenIdConnectProviderThumbprintRequest,
} from "../models/action-update-open-id-connect-provider-thumbprint-request.js";
import {
  actionUpdateRoleDescriptionRequestSchema,
  type ActionUpdateRoleDescriptionRequest,
} from "../models/action-update-role-description-request.js";
import {
  actionUploadServerCertificateRequestSchema,
  type ActionUploadServerCertificateRequest,
} from "../models/action-upload-server-certificate-request.js";
import {
  actionUploadSigningCertificateRequestSchema,
  type ActionUploadSigningCertificateRequest,
} from "../models/action-upload-signing-certificate-request.js";
import {
  actionUploadSshPublicKeyRequestSchema,
  type ActionUploadSshPublicKeyRequest,
} from "../models/action-upload-ssh-public-key-request.js";
import { crlDetailResponseSchema, type CrlDetailResponse } from "../models/crl-detail-response.js";
import { crlsRequestSchema, type CrlsRequest } from "../models/crls-request.js";
import {
  deleteAttributeMappingResponseSchema,
  type DeleteAttributeMappingResponse,
} from "../models/delete-attribute-mapping-response.js";
import { listCrlsResponseSchema, type ListCrlsResponse } from "../models/list-crls-response.js";
import { listProfilesResponseSchema, type ListProfilesResponse } from "../models/list-profiles-response.js";
import { listSubjectsResponseSchema, type ListSubjectsResponse } from "../models/list-subjects-response.js";
import {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  listTrustAnchorsResponseSchema,
  type ListTrustAnchorsResponse,
} from "../models/list-trust-anchors-response.js";
import {
  profileDetailResponseSchema,
  type ProfileDetailResponse,
} from "../models/profile-detail-response.js";
import {
  profilesMappingsRequestSchema,
  type ProfilesMappingsRequest,
} from "../models/profiles-mappings-request.js";
import { profilesRequestSchema, type ProfilesRequest } from "../models/profiles-request.js";
import {
  putAttributeMappingResponseSchema,
  type PutAttributeMappingResponse,
} from "../models/put-attribute-mapping-response.js";
import {
  putNotificationSettingsResponseSchema,
  type PutNotificationSettingsResponse,
} from "../models/put-notification-settings-response.js";
import {
  putNotificationsSettingsRequestSchema,
  type PutNotificationsSettingsRequest,
} from "../models/put-notifications-settings-request.js";
import {
  resetNotificationSettingsResponseSchema,
  type ResetNotificationSettingsResponse,
} from "../models/reset-notification-settings-response.js";
import {
  resetNotificationsSettingsRequestSchema,
  type ResetNotificationsSettingsRequest,
} from "../models/reset-notifications-settings-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  subjectDetailResponseSchema,
  type SubjectDetailResponse,
} from "../models/subject-detail-response.js";
import { tagResourceRequestSchema, type TagResourceRequest } from "../models/tag-resource-request.js";
import { tooManyTagsExceptionSchema, type TooManyTagsException } from "../models/too-many-tags-exception.js";
import {
  trustAnchorDetailResponseSchema,
  type TrustAnchorDetailResponse,
} from "../models/trust-anchor-detail-response.js";
import { trustanchorsRequestSchema, type TrustanchorsRequest } from "../models/trustanchors-request.js";
import { untagResourceRequestSchema, type UntagResourceRequest } from "../models/untag-resource-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Acquire Role
   *
   * @remarks
   * Creates an IAM role from the specified role template. The new role takes its
   * configuration—including its name, path, trust policy, inline and managed policies, permissions
   * boundary, tags, and maximum session duration—from the role template version that you specify.
   * For more information about roles, see IAM roles in the IAM User Guide. If the template version
   * defines parameters, use the ReplacementValues parameter to supply the values that the service
   * substitutes into the role during creation.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcquireRoleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acquireRole(
    request: Operations.AcquireRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AcquireRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcquireRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAcquireRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AcquireRoleError,
      },
      options,
    );
  }

  /**
   * Add Client IDTo Open IDConnect Provider
   *
   * @remarks
   * Adds a new client ID (also known as audience) to the list of client IDs already registered for
   * the specified IAM OpenID Connect (OIDC) provider resource. This operation is idempotent; it
   * does not fail or return an error if you add an existing client ID to the provider.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddClientIdToOpenIdConnectProviderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addClientIdToOpenIdConnectProvider(
    request: Operations.AddClientIdToOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AddClientIdToOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddClientIDToOpenIDConnectProvider"),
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
              schema: actionAddClientIdToOpenIdConnectProviderRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AddClientIdToOpenIdConnectProviderError,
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
   * @throws {@link Operations.AssumeRoleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assumeRole(
    request: Operations.AssumeRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssumeRoleError> {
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
        errorFactory: Operations.AssumeRoleError,
      },
      options,
    );
  }

  /**
   * Assume Role With SAML
   *
   * @remarks
   * Returns a set of temporary security credentials for users who have been authenticated via a
   * SAML authentication response. This operation provides a mechanism for tying an enterprise
   * identity store or directory to role-based Amazon Web Services access without user-specific
   * credentials or configuration. For a comparison of AssumeRoleWithSAML with the other API
   * operations that produce temporary credentials, see Requesting Temporary Security Credentials
   * and Compare STS credentials in the IAM User Guide. The temporary security credentials returned
   * by this operation consist of an access key ID, a secret access key, and a security token.
   * Applications can use these temporary security credentials to sign calls to Amazon Web Services
   * services. AssumeRoleWithSAML will not work on IAM Identity Center managed roles. These roles'
   * names start with AWSReservedSSO_. Session Duration By default, the temporary security
   * credentials created by AssumeRoleWithSAML last for one hour. However, you can use the optional
   * DurationSeconds parameter to specify the duration of your session. Your role session lasts for
   * the duration that you specify, or until the time specified in the SAML authentication
   * response's
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeRoleWithSamlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assumeRoleWithSaml(
    request: Operations.AssumeRoleWithSamlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssumeRoleWithSamlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=AssumeRoleWithSAML"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssumeRoleWithSamlRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssumeRoleWithSamlError,
      },
      options,
    );
  }

  /**
   * Assume Role With Web Identity
   *
   * @remarks
   * Returns a set of temporary security credentials for users who have been authenticated in a
   * mobile or web application with a web identity provider. Example providers include the OAuth 2.0
   * providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider
   * such as Google or Amazon Cognito federated identities. For mobile applications, we recommend
   * that you use Amazon Cognito. You can use Amazon Cognito with the Amazon Web Services SDK for
   * iOS Developer Guide and the Amazon Web Services SDK for Android Developer Guide to uniquely
   * identify a user. You can also supply the user with a consistent identity throughout the
   * lifetime of an application. To learn more about Amazon Cognito, see Amazon Cognito identity
   * pools in Amazon Cognito Developer Guide. Calling AssumeRoleWithWebIdentity does not require the
   * use of Amazon Web Services security credentials. Therefore, you can distribute an application
   * (for example, on mobile devices) that requests temporary security credentials without including
   * long-term Amazon Web Services credentials in the application. You also don't need to deploy
   * server-based proxy services that use long-term Amazon Web Services credentials. Inst
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeRoleWithWebIdentityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assumeRoleWithWebIdentity(
    request: Operations.AssumeRoleWithWebIdentityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssumeRoleWithWebIdentityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=AssumeRoleWithWebIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssumeRoleWithWebIdentityRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssumeRoleWithWebIdentityError,
      },
      options,
    );
  }

  /**
   * Assume Root
   *
   * @remarks
   * Returns a set of short term credentials you can use to perform privileged tasks on a member
   * account in your organization. You must use credentials from an Organizations management account
   * or a delegated administrator account for IAM to call AssumeRoot. You cannot use root user
   * credentials to make this call. Before you can launch a privileged session, you must have
   * centralized root access in your organization. For steps to enable this feature, see Centralize
   * root access for member accounts in the IAM User Guide. The STS global endpoint is not supported
   * for AssumeRoot. You must send this request to a Regional STS endpoint. For more information,
   * see Endpoints. You can track AssumeRoot in CloudTrail logs to determine what actions were
   * performed in a session. For more information, see Track privileged tasks in CloudTrail in the
   * IAM User Guide. When granting access to privileged tasks you should only grant the necessary
   * permissions required to perform that task. For more information, see Security best practices in
   * IAM. In addition, you can use service control policies (SCPs) to manage and limit permissions
   * in your organization. See General examples in the Organizations User Guide for mor
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeRootError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assumeRoot(
    request: Operations.AssumeRootRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssumeRootError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=AssumeRoot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssumeRootRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssumeRootError,
      },
      options,
    );
  }

  /**
   * Change Password
   *
   * @remarks
   * Changes the password of the IAM user who is calling this operation. This operation can be
   * performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in
   * the Amazon Web Services Management Console. The Amazon Web Services account root user password
   * is not affected by this operation. Use UpdateLoginProfile to use the CLI, the Amazon Web
   * Services API, or the Users page in the IAM console to change the password for any IAM user. For
   * more information about modifying passwords, see Managing passwords in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ChangePasswordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  changePassword(
    request: Operations.ChangePasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ChangePasswordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ChangePassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionChangePasswordRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ChangePasswordError,
      },
      options,
    );
  }

  /**
   * Create Account Alias
   *
   * @remarks
   * Creates an alias for your Amazon Web Services account. For information about using an Amazon
   * Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account
   * alias in the Amazon Web Services Sign-In User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateAccountAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAccountAlias(
    request: Operations.CreateAccountAliasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateAccountAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateAccountAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateAccountAliasRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateAccountAliasError,
      },
      options,
    );
  }

  /**
   * Create Profile
   *
   * @remarks
   * Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You
   * use profiles to intersect permissions with IAM managed policies. Required permissions:
   * rolesanywhere:CreateProfile.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProfile(
    request: Operations.CreateProfileRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ProfileDetailResponse, Operations.CreateProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => profilesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: profileDetailResponseSchema },
        errorFactory: Operations.CreateProfileError,
      },
      options,
    );
  }

  /**
   * Create Service Linked Role
   *
   * @remarks
   * Creates an IAM role that is linked to a specific Amazon Web Services service. The service
   * controls the attached policies and when the role can be deleted. This helps ensure that the
   * service is not broken by an unexpectedly changed or deleted role, which could put your Amazon
   * Web Services resources into an unknown state. Allowing the service to control the role helps
   * improve service stability and proper cleanup when a service and its role are no longer needed.
   * For more information, see Using service-linked roles in the IAM User Guide. To attach a policy
   * to this service-linked role, you must make the request using the Amazon Web Services service
   * that depends on this role.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateServiceLinkedRoleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createServiceLinkedRole(
    request: Operations.CreateServiceLinkedRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateServiceLinkedRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateServiceLinkedRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateServiceLinkedRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateServiceLinkedRoleError,
      },
      options,
    );
  }

  /**
   * Create Trust Anchor
   *
   * @remarks
   * Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate
   * authority (CA). You can define a trust anchor as a reference to an Private Certificate
   * Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can
   * authenticate with the trust anchor using certificates issued by the CA in exchange for
   * temporary Amazon Web Services credentials. Required permissions:
   * rolesanywhere:CreateTrustAnchor.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateTrustAnchorError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrustAnchor(
    request: Operations.CreateTrustAnchorRequest = {},
    options?: RequestOptions,
  ): ApiPromise<TrustAnchorDetailResponse, Operations.CreateTrustAnchorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/trustanchors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trustanchorsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: trustAnchorDetailResponseSchema },
        errorFactory: Operations.CreateTrustAnchorError,
      },
      options,
    );
  }

  /**
   * Deactivate MFADevice
   *
   * @remarks
   * Deactivates the specified MFA device and removes it from association with the user name for
   * which it was originally enabled. For more information about creating and working with virtual
   * MFA devices, see Enabling a virtual multi-factor authentication (MFA) device in the IAM User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeactivateMfaDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deactivateMfaDevice(
    request: Operations.DeactivateMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeactivateMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeactivateMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeactivateMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeactivateMfaDeviceError,
      },
      options,
    );
  }

  /**
   * Decode Authorization Message
   *
   * @remarks
   * Decodes additional information about the authorization status of a request from an encoded
   * message returned in response to an Amazon Web Services request. For example, if a user is not
   * authorized to perform an operation that he or she has requested, the request returns a
   * Client.UnauthorizedOperation response (an HTTP 403 response). Some Amazon Web Services
   * operations additionally return an encoded message that can provide details about this
   * authorization failure. Only certain Amazon Web Services operations return an encoded
   * authorization message. The documentation for an individual operation indicates whether that
   * operation returns an encoded message in addition to returning an HTTP code. The message is
   * encoded because the details of the authorization status can contain privileged information that
   * the user who requested the operation should not see. To decode an authorization status message,
   * a user must be granted permissions through an IAM policy to request the
   * DecodeAuthorizationMessage (sts:DecodeAuthorizationMessage) action. The decoded message
   * includes the following type of information: Whether the request was denied due to an explicit
   * deny or due to the absence of an explicit
   *
   * @returns Success
   *
   * @throws {@link Operations.DecodeAuthorizationMessageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  decodeAuthorizationMessage(
    request: Operations.DecodeAuthorizationMessageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DecodeAuthorizationMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=DecodeAuthorizationMessage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDecodeAuthorizationMessageRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DecodeAuthorizationMessageError,
      },
      options,
    );
  }

  /**
   * Delete Account Alias
   *
   * @remarks
   * Deletes the specified Amazon Web Services account alias. For information about using an Amazon
   * Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account
   * alias in the Amazon Web Services Sign-In User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteAccountAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccountAlias(
    request: Operations.DeleteAccountAliasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteAccountAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteAccountAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteAccountAliasRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteAccountAliasError,
      },
      options,
    );
  }

  /**
   * Delete Attribute Mapping
   *
   * @remarks
   * Delete an entry from the attribute mapping rules enforced by a given profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteAttributeMappingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAttributeMapping(
    request: Operations.DeleteAttributeMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAttributeMappingResponse, Operations.DeleteAttributeMappingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/profiles/{profileId}/mappings",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [
          { name: "certificateField", value: request.certificateField, schema: s.string() },
          { name: "specifiers", value: request.specifiers, schema: s.optional(s.array(s.string())) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAttributeMappingResponseSchema },
        errorFactory: Operations.DeleteAttributeMappingError,
      },
      options,
    );
  }

  /**
   * Delete Role Permissions Boundary
   *
   * @remarks
   * Deletes the permissions boundary for the specified IAM role. You cannot set the boundary for a
   * service-linked role. Deleting the permissions boundary for a role might increase its
   * permissions. For example, it might allow anyone who assumes the role to perform all the actions
   * granted in its permissions policies.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteRolePermissionsBoundaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRolePermissionsBoundary(
    request: Operations.DeleteRolePermissionsBoundaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteRolePermissionsBoundaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRolePermissionsBoundary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteRolePermissionsBoundaryRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteRolePermissionsBoundaryError,
      },
      options,
    );
  }

  /**
   * Delete Service Linked Role
   *
   * @remarks
   * Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use
   * to check the status of the deletion. Before you call this operation, confirm that the role has
   * no active sessions and that any resources used by the role in the linked service are deleted.
   * If you call this operation more than once for the same service-linked role and an earlier
   * deletion task is not complete, then the DeletionTaskId of the earlier request is returned. If
   * you submit a deletion request for a service-linked role whose linked service is still accessing
   * a resource, then the deletion task fails. If it fails, the GetServiceLinkedRoleDeletionStatus
   * operation returns the reason for the failure, usually including the resources that must be
   * deleted. To delete the service-linked role, you must first remove those resources from the
   * linked service and then submit the deletion request again. Resources are specific to the
   * service that is linked to the role. For more information about removing resources from a
   * service, see the Amazon Web Services documentation for your service. For more information about
   * service-linked roles, see Roles terms and concepts: Amazon Web Services service-linked
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteServiceLinkedRoleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteServiceLinkedRole(
    request: Operations.DeleteServiceLinkedRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteServiceLinkedRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteServiceLinkedRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteServiceLinkedRoleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteServiceLinkedRoleError,
      },
      options,
    );
  }

  /**
   * Delete User Permissions Boundary
   *
   * @remarks
   * Deletes the permissions boundary for the specified IAM user. Deleting the permissions boundary
   * for a user might increase its permissions by allowing the user to perform all the actions
   * granted in its permissions policies.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteUserPermissionsBoundaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPermissionsBoundary(
    request: Operations.DeleteUserPermissionsBoundaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteUserPermissionsBoundaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteUserPermissionsBoundary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteUserPermissionsBoundaryRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteUserPermissionsBoundaryError,
      },
      options,
    );
  }

  /**
   * Disable Organizations Root Credentials Management
   *
   * @remarks
   * Disables the management of privileged root user credentials across member accounts in your
   * organization. When you disable this feature, the management account and the delegated
   * administrator for IAM can no longer manage root user credentials for member accounts in your
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisableOrganizationsRootCredentialsManagementError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableOrganizationsRootCredentialsManagement(
    request: Operations.DisableOrganizationsRootCredentialsManagementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisableOrganizationsRootCredentialsManagementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableOrganizationsRootCredentialsManagement"),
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
              schema: actionDisableOrganizationsRootCredentialsManagementRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisableOrganizationsRootCredentialsManagementError,
      },
      options,
    );
  }

  /**
   * Disable Organizations Root Sessions
   *
   * @remarks
   * Disables root user sessions for privileged tasks across member accounts in your organization.
   * When you disable this feature, the management account and the delegated administrator for IAM
   * can no longer perform privileged tasks on member accounts in your organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisableOrganizationsRootSessionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableOrganizationsRootSessions(
    request: Operations.DisableOrganizationsRootSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisableOrganizationsRootSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableOrganizationsRootSessions"),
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
              schema: actionDisableOrganizationsRootSessionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisableOrganizationsRootSessionsError,
      },
      options,
    );
  }

  /**
   * Disable Outbound Web Identity Federation
   *
   * @remarks
   * Disables the outbound identity federation feature for your Amazon Web Services account. When
   * disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON
   * Web Tokens (JWTs) for authentication with external services. This operation does not affect
   * tokens that were issued before the feature was disabled.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisableOutboundWebIdentityFederationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableOutboundWebIdentityFederation(
    request: Operations.DisableOutboundWebIdentityFederationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisableOutboundWebIdentityFederationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableOutboundWebIdentityFederation"),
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
              schema: actionDisableOutboundWebIdentityFederationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisableOutboundWebIdentityFederationError,
      },
      options,
    );
  }

  /**
   * Enable Organizations Root Credentials Management
   *
   * @remarks
   * Enables the management of privileged root user credentials across member accounts in your
   * organization. When you enable root credentials management for centralized root access, the
   * management account and the delegated administrator for IAM can manage root user credentials for
   * member accounts in your organization. Before you enable centralized root access, you must have
   * an account configured with the following settings: You must manage your Amazon Web Services
   * accounts in Organizations. Enable trusted access for Identity and Access Management in
   * Organizations. For details, see IAM and Organizations in the Organizations User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnableOrganizationsRootCredentialsManagementError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableOrganizationsRootCredentialsManagement(
    request: Operations.EnableOrganizationsRootCredentialsManagementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnableOrganizationsRootCredentialsManagementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableOrganizationsRootCredentialsManagement"),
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
              schema: actionEnableOrganizationsRootCredentialsManagementRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnableOrganizationsRootCredentialsManagementError,
      },
      options,
    );
  }

  /**
   * Enable Organizations Root Sessions
   *
   * @remarks
   * Allows the management account or delegated administrator to perform privileged tasks on member
   * accounts in your organization. For more information, see Centrally manage root access for
   * member accounts in the Identity and Access Management User Guide. Before you enable this
   * feature, you must have an account configured with the following settings: You must manage your
   * Amazon Web Services accounts in Organizations. Enable trusted access for Identity and Access
   * Management in Organizations. For details, see IAM and Organizations in the Organizations User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnableOrganizationsRootSessionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableOrganizationsRootSessions(
    request: Operations.EnableOrganizationsRootSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnableOrganizationsRootSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableOrganizationsRootSessions"),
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
              schema: actionEnableOrganizationsRootSessionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnableOrganizationsRootSessionsError,
      },
      options,
    );
  }

  /**
   * Enable Outbound Web Identity Federation
   *
   * @remarks
   * Enables the outbound identity federation feature for your Amazon Web Services account. When
   * enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web
   * Tokens (JWTs) for secure authentication with external services. This operation also generates a
   * unique issuer URL for your Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnableOutboundWebIdentityFederationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableOutboundWebIdentityFederation(
    request: Operations.EnableOutboundWebIdentityFederationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnableOutboundWebIdentityFederationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableOutboundWebIdentityFederation"),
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
              schema: actionEnableOutboundWebIdentityFederationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnableOutboundWebIdentityFederationError,
      },
      options,
    );
  }

  /**
   * Generate Credential Report
   *
   * @remarks
   * Generates a credential report for the Amazon Web Services account. For more information about
   * the credential report, see Getting credential reports in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateCredentialReportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateCredentialReport(
    request: Operations.GenerateCredentialReportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateCredentialReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GenerateCredentialReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGenerateCredentialReportRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateCredentialReportError,
      },
      options,
    );
  }

  /**
   * Generate Organizations Access Report
   *
   * @remarks
   * Generates a report for service last accessed data for Organizations. You can generate a report
   * for any entities (organization root, organizational unit, or account) or policies in your
   * organization. To call this operation, you must be signed in using your Organizations management
   * account credentials. You can use your long-term IAM user or root user credentials, or temporary
   * credentials from assuming an IAM role. SCPs must be enabled for your organization root. You
   * must have the required IAM and Organizations permissions. For more information, see Refining
   * permissions using service last accessed data in the IAM User Guide. You can generate a service
   * last accessed data report for entities by specifying only the entity's path. This data includes
   * a list of services that are allowed by any service control policies (SCPs) that apply to the
   * entity. You can generate a service last accessed data report for a policy by specifying an
   * entity's path and an optional Organizations policy ID. This data includes a list of services
   * that are allowed by the specified SCP. For each service in both report types, the data includes
   * the most recent account activity that the policy allows to account princip
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateOrganizationsAccessReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateOrganizationsAccessReport(
    request: Operations.GenerateOrganizationsAccessReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GenerateOrganizationsAccessReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GenerateOrganizationsAccessReport"),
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
              schema: actionGenerateOrganizationsAccessReportRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GenerateOrganizationsAccessReportError,
      },
      options,
    );
  }

  /**
   * Get Access Key Info
   *
   * @remarks
   * Returns the account identifier for the specified access key ID. Access keys consist of two
   * parts: an access key ID (for example, AKIAIOSFODNN7EXAMPLE) and a secret access key (for
   * example, wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY). For more information about access keys, see
   * Managing Access Keys for IAM Users in the IAM User Guide. When you pass an access key ID to
   * this operation, it returns the ID of the Amazon Web Services account to which the keys belong.
   * Access key IDs beginning with AKIA are long-term credentials for an IAM user or the Amazon Web
   * Services account root user. Access key IDs beginning with ASIA are temporary credentials that
   * are created using STS operations. If the account in the response belongs to you, you can sign
   * in as the root user and review your root user access keys. Then, you can pull a credentials
   * report to learn which IAM user owns the keys. To learn who requested the temporary credentials
   * for an ASIA access key, view the STS events in your CloudTrail logs in the IAM User Guide. This
   * operation does not indicate the state of the access key. The key might be active, inactive, or
   * deleted. Active keys might not have permissions to perform an operation. Pro
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessKeyInfo(
    request: Operations.GetAccessKeyInfoRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=GetAccessKeyInfo"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetAccessKeyInfoRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Access Key Last Used
   *
   * @remarks
   * Retrieves information about when the specified access key was last used. The information
   * includes the date and time of last use, along with the Amazon Web Services service and Region
   * that were specified in the last request made with that key.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessKeyLastUsed(
    request: Operations.GetAccessKeyLastUsedRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAccessKeyLastUsed"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetAccessKeyLastUsedRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Account Authorization Details
   *
   * @remarks
   * Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web
   * Services account, including their relationships to one another. Use this operation to obtain a
   * snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your
   * account. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can
   * use a URL decoding method to convert the policy back to plain JSON text. For example, if you
   * use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java
   * SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding
   * automatically. You can optionally filter the results using the Filter parameter. You can
   * paginate the results using the MaxItems and Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountAuthorizationDetailsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountAuthorizationDetails(
    request: Operations.GetAccountAuthorizationDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountAuthorizationDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAccountAuthorizationDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetAccountAuthorizationDetailsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountAuthorizationDetailsError,
      },
      options,
    );
  }

  /**
   * Get Account Properties
   *
   * @remarks
   * Retrieves the account-level properties for the caller's Amazon Web Services account. Account
   * properties are configuration settings that control account-wide IAM features such as Role
   * Manager. The service returns properties as key-value pairs in Namespace/PropertyName format.
   * Each namespace groups related configuration settings. Use PutAccountProperties to modify these
   * properties.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountPropertiesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountProperties(
    request: Operations.GetAccountPropertiesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountPropertiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAccountProperties"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetAccountPropertiesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountPropertiesError,
      },
      options,
    );
  }

  /**
   * Get Account Summary
   *
   * @remarks
   * Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account.
   * For information about IAM quotas, see IAM and STS quotas in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountSummaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountSummary(
    request: Operations.GetAccountSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAccountSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetAccountSummaryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountSummaryError,
      },
      options,
    );
  }

  /**
   * Get Caller Identity
   *
   * @remarks
   * Returns details about the IAM user or role whose credentials are used to call the operation. No
   * permissions are required to perform this operation. If an administrator attaches a policy to
   * your identity that explicitly denies access to the sts:GetCallerIdentity action, you can still
   * perform this operation. Permissions are not required because the same information is returned
   * when access is denied. To view an example response, see I Am Not Authorized to Perform:
   * iam:DeleteVirtualMFADevice in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCallerIdentity(
    request: Operations.GetCallerIdentityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=GetCallerIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetCallerIdentityRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Context Keys For Custom Policy
   *
   * @remarks
   * Gets a list of all of the context keys referenced in the input policies. The policies are
   * supplied as a list of one or more strings. To get the context keys from policies associated
   * with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. Context keys are
   * variables maintained by Amazon Web Services and its services that provide details about the
   * context of an API query request. Context keys can be evaluated by testing against a value
   * specified in an IAM policy. Use GetContextKeysForCustomPolicy to understand what key names and
   * values you must supply when you call SimulateCustomPolicy. Note that all parameters are shown
   * in unencoded form here for clarity but must be URL encoded to be included as a part of a real
   * HTML request.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetContextKeysForCustomPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContextKeysForCustomPolicy(
    request: Operations.GetContextKeysForCustomPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetContextKeysForCustomPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetContextKeysForCustomPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetContextKeysForCustomPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetContextKeysForCustomPolicyError,
      },
      options,
    );
  }

  /**
   * Get Context Keys For Principal Policy
   *
   * @remarks
   * Gets a list of all of the context keys referenced in all the IAM policies that are attached to
   * the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user,
   * then the request also includes all of the policies attached to groups that the user is a member
   * of. You can optionally include a list of one or more additional policies, specified as strings.
   * If you want to include only a list of policies by string, use GetContextKeysForCustomPolicy
   * instead. Note: This operation discloses information about the permissions granted to other
   * users. If you do not want users to see other user's permissions, then consider allowing them to
   * use GetContextKeysForCustomPolicy instead. Context keys are variables maintained by Amazon Web
   * Services and its services that provide details about the context of an API query request.
   * Context keys can be evaluated by testing against a value in an IAM policy. Use
   * GetContextKeysForPrincipalPolicy to understand what key names and values you must supply when
   * you call SimulatePrincipalPolicy. This operation doesn't return context keys referenced by
   * service control policies (SCPs). Only context keys referenced by the identity-based polic
   *
   * @returns Success
   *
   * @throws {@link Operations.GetContextKeysForPrincipalPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContextKeysForPrincipalPolicy(
    request: Operations.GetContextKeysForPrincipalPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetContextKeysForPrincipalPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetContextKeysForPrincipalPolicy"),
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
              schema: actionGetContextKeysForPrincipalPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetContextKeysForPrincipalPolicyError,
      },
      options,
    );
  }

  /**
   * Get Credential Report
   *
   * @remarks
   * Retrieves a credential report for the Amazon Web Services account. For more information about
   * the credential report, see Getting credential reports in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCredentialReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCredentialReport(
    request: Operations.GetCredentialReportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCredentialReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetCredentialReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetCredentialReportRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCredentialReportError,
      },
      options,
    );
  }

  /**
   * Get Delegated Access Token
   *
   * @remarks
   * Exchanges a trade-in token for temporary Amazon Web Services credentials with the permissions
   * associated with the assumed principal. This operation allows you to obtain credentials for a
   * specific principal based on a trade-in token, enabling delegation of access to Amazon Web
   * Services resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDelegatedAccessTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDelegatedAccessToken(
    request: Operations.GetDelegatedAccessTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetDelegatedAccessTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=GetDelegatedAccessToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetDelegatedAccessTokenRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetDelegatedAccessTokenError,
      },
      options,
    );
  }

  /**
   * Get Federation Token
   *
   * @remarks
   * Returns a set of temporary security credentials (consisting of an access key ID, a secret
   * access key, and a security token) for a user. A typical use is in a proxy application that gets
   * temporary security credentials on behalf of distributed applications inside a corporate
   * network. You must call the GetFederationToken operation using the long-term security
   * credentials of an IAM user. As a result, this call is appropriate in contexts where those
   * credentials can be safeguarded, usually in a server-based application. For a comparison of
   * GetFederationToken with the other API operations that produce temporary credentials, see
   * Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide.
   * Although it is possible to call GetFederationToken using the security credentials of an Amazon
   * Web Services account root user rather than an IAM user that you create for the purpose of a
   * proxy application, we do not recommend it. For more information, see Safeguard your root user
   * credentials and don't use them for everyday tasks in the IAM User Guide. You can create a
   * mobile-based or browser-based app that can authenticate users using a web identity provider
   * like Login with
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFederationTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFederationToken(
    request: Operations.GetFederationTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetFederationTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=GetFederationToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetFederationTokenRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetFederationTokenError,
      },
      options,
    );
  }

  /**
   * Get Human Readable Summary
   *
   * @remarks
   * Retrieves a human readable summary for a given entity. At this time, the only supported entity
   * type is delegation-request This method uses a Large Language Model (LLM) to generate the
   * summary. If a delegation request has no owner or owner account, GetHumanReadableSummary for
   * that delegation request can be called by any account. If the owner account is assigned but
   * there is no owner id, only identities within that owner account can call
   * GetHumanReadableSummary for the delegation request to retrieve a summary of that request. Once
   * the delegation request is fully owned, the owner of the request gets a default permission to
   * get that delegation request. For more details, read default permissions granted to delegation
   * requests. These rules are identical to GetDelegationRequest API behavior, such that a party who
   * has permissions to call GetDelegationRequest for a given delegation request will always be able
   * to retrieve the human readable summary for that request.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetHumanReadableSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHumanReadableSummary(
    request: Operations.GetHumanReadableSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetHumanReadableSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetHumanReadableSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetHumanReadableSummaryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetHumanReadableSummaryError,
      },
      options,
    );
  }

  /**
   * Get Organizations Access Report
   *
   * @remarks
   * Retrieves the service last accessed data report for Organizations that was previously generated
   * using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of
   * your report job and the report contents. Depending on the parameters that you passed when you
   * generated the report, the data returned could include different information. For details, see
   * GenerateOrganizationsAccessReport. To call this operation, you must be signed in to the
   * management account in your organization. SCPs must be enabled for your organization root. You
   * must have permissions to perform this operation. For more information, see Refining permissions
   * using service last accessed data in the IAM User Guide. For each service that principals in an
   * account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns
   * details about the most recent access attempt. If there was no attempt, the service is listed
   * without details about the most recent attempt to access the service. If the operation fails, it
   * returns the reason that it failed. By default, the list is sorted by service namespace.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOrganizationsAccessReportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOrganizationsAccessReport(
    request: Operations.GetOrganizationsAccessReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOrganizationsAccessReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetOrganizationsAccessReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetOrganizationsAccessReportRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOrganizationsAccessReportError,
      },
      options,
    );
  }

  /**
   * Get Outbound Web Identity Federation Info
   *
   * @remarks
   * Retrieves the configuration information for the outbound identity federation feature in your
   * Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web
   * Services account and the current enabled/disabled status of the feature. Use this operation to
   * obtain the issuer URL that you need to configure trust relationships with external services.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOutboundWebIdentityFederationInfoError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOutboundWebIdentityFederationInfo(
    request: Operations.GetOutboundWebIdentityFederationInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOutboundWebIdentityFederationInfoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetOutboundWebIdentityFederationInfo"),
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
              schema: actionGetOutboundWebIdentityFederationInfoRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOutboundWebIdentityFederationInfoError,
      },
      options,
    );
  }

  /**
   * Get Role Template Version
   *
   * @remarks
   * Retrieves information about a version of the specified role template. Role templates define a
   * reusable configuration—including role name and path patterns, trust policy, inline and managed
   * policies, permissions boundary, tags, and maximum session duration—that you use to create IAM
   * roles with AcquireRole. If you do not specify a minor version, the service returns the
   * template's default minor version.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRoleTemplateVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoleTemplateVersion(
    request: Operations.GetRoleTemplateVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRoleTemplateVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetRoleTemplateVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetRoleTemplateVersionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRoleTemplateVersionError,
      },
      options,
    );
  }

  /**
   * Get Service Linked Role Deletion Status
   *
   * @remarks
   * Retrieves the status of your service-linked role deletion. After you use
   * DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the
   * DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the
   * deletion. If the deletion fails, this operation returns the reason that it failed, if that
   * information is returned by the service.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetServiceLinkedRoleDeletionStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getServiceLinkedRoleDeletionStatus(
    request: Operations.GetServiceLinkedRoleDeletionStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetServiceLinkedRoleDeletionStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetServiceLinkedRoleDeletionStatus"),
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
              schema: actionGetServiceLinkedRoleDeletionStatusRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetServiceLinkedRoleDeletionStatusError,
      },
      options,
    );
  }

  /**
   * Get Session Token
   *
   * @remarks
   * Returns a set of temporary credentials for an Amazon Web Services account or IAM user. The
   * credentials consist of an access key ID, a secret access key, and a security token. Typically,
   * you use GetSessionToken if you want to use MFA to protect programmatic calls to specific Amazon
   * Web Services API operations like Amazon EC2 StopInstances. MFA-enabled IAM users must call
   * GetSessionToken and submit an MFA code that is associated with their MFA device. Using the
   * temporary security credentials that the call returns, IAM users can then make programmatic
   * calls to API operations that require MFA authentication. An incorrect MFA code causes the API
   * to return an access denied error. For a comparison of GetSessionToken with the other API
   * operations that produce temporary credentials, see Requesting Temporary Security Credentials
   * and Compare STS credentials in the IAM User Guide. No permissions are required for users to
   * perform this operation. The purpose of the sts:GetSessionToken operation is to authenticate the
   * user using MFA. You cannot use policies to control authentication operations. For more
   * information, see Permissions for GetSessionToken in the IAM User Guide. Session Duration The G
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionToken(
    request: Operations.GetSessionTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSessionTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=GetSessionToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetSessionTokenRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSessionTokenError,
      },
      options,
    );
  }

  /**
   * Get Subject
   *
   * @remarks
   * Gets a subject, which associates a certificate identity with authentication attempts. The
   * subject stores auditing information such as the status of the last authentication attempt, the
   * certificate data used in the attempt, and the last time the associated identity attempted
   * authentication. Required permissions: rolesanywhere:GetSubject.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSubjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubject(
    request: Operations.GetSubjectRequest,
    options?: RequestOptions,
  ): ApiPromise<SubjectDetailResponse, Operations.GetSubjectError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/subject/{subjectId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "subjectId", value: request.subjectId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subjectDetailResponseSchema },
        errorFactory: Operations.GetSubjectError,
      },
      options,
    );
  }

  /**
   * Get Web Identity Token
   *
   * @remarks
   * Returns a signed JSON Web Token (JWT) that represents the calling Amazon Web Services identity.
   * The returned JWT can be used to authenticate with external services that support OIDC
   * discovery. The token is signed by Amazon Web Services STS and can be publicly verified using
   * the verification keys published at the issuer's JWKS endpoint. The GetWebIdentityToken API is
   * not available on the STS Global endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetWebIdentityTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebIdentityToken(
    request: Operations.GetWebIdentityTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetWebIdentityTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/?Action=GetWebIdentityToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetWebIdentityTokenRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetWebIdentityTokenError,
      },
      options,
    );
  }

  /**
   * Import Crl
   *
   * @remarks
   * Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been
   * revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must
   * be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials.
   * Required permissions: rolesanywhere:ImportCrl.
   *
   * @returns Success
   *
   * @throws {@link Operations.ImportCrl2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importCrl2(
    request: Operations.ImportCrl2Request = {},
    options?: RequestOptions,
  ): ApiPromise<CrlDetailResponse, Operations.ImportCrl2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => crlsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: crlDetailResponseSchema },
        errorFactory: Operations.ImportCrl2Error,
      },
      options,
    );
  }

  /**
   * List Account Aliases
   *
   * @remarks
   * Lists the account alias associated with the Amazon Web Services account (Note: you can have
   * only one). For information about using an Amazon Web Services account alias, see Creating,
   * deleting, and listing an Amazon Web Services account alias in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountAliasesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccountAliases(
    request: Operations.ListAccountAliasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAccountAliasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListAccountAliases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListAccountAliasesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAccountAliasesError,
      },
      options,
    );
  }

  /**
   * List Attached Group Policies
   *
   * @remarks
   * Lists all managed policies that are attached to the specified IAM group. An IAM group can also
   * have inline policies embedded with it. To list the inline policies for a group, use
   * ListGroupPolicies. For information about policies, see Managed policies and inline policies in
   * the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. You
   * can use the PathPrefix parameter to limit the list of policies to only those matching the
   * specified path prefix. If there are no policies attached to the specified group (or none that
   * match the specified path prefix), the operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachedGroupPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachedGroupPolicies(
    request: Operations.ListAttachedGroupPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAttachedGroupPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListAttachedGroupPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListAttachedGroupPoliciesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAttachedGroupPoliciesError,
      },
      options,
    );
  }

  /**
   * List Attached Role Policies
   *
   * @remarks
   * Lists all managed policies that are attached to the specified IAM role. An IAM role can also
   * have inline policies embedded with it. To list the inline policies for a role, use
   * ListRolePolicies. For information about policies, see Managed policies and inline policies in
   * the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. You
   * can use the PathPrefix parameter to limit the list of policies to only those matching the
   * specified path prefix. If there are no policies attached to the specified role (or none that
   * match the specified path prefix), the operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachedRolePoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachedRolePolicies(
    request: Operations.ListAttachedRolePoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAttachedRolePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListAttachedRolePolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListAttachedRolePoliciesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAttachedRolePoliciesError,
      },
      options,
    );
  }

  /**
   * List Attached User Policies
   *
   * @remarks
   * Lists all managed policies that are attached to the specified IAM user. An IAM user can also
   * have inline policies embedded with it. To list the inline policies for a user, use
   * ListUserPolicies. For information about policies, see Managed policies and inline policies in
   * the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. You
   * can use the PathPrefix parameter to limit the list of policies to only those matching the
   * specified path prefix. If there are no policies attached to the specified group (or none that
   * match the specified path prefix), the operation returns an empty list.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachedUserPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachedUserPolicies(
    request: Operations.ListAttachedUserPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAttachedUserPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListAttachedUserPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListAttachedUserPoliciesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAttachedUserPoliciesError,
      },
      options,
    );
  }

  /**
   * List Crls
   *
   * @remarks
   * Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web
   * Services Region. Required permissions: rolesanywhere:ListCrls.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCrls2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCrls2(
    request: Operations.ListCrls2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListCrlsResponse, Operations.ListCrls2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/crls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCrlsResponseSchema },
        errorFactory: Operations.ListCrls2Error,
      },
      options,
    );
  }

  /**
   * List Entities For Policy
   *
   * @remarks
   * Lists all IAM users, groups, and roles that the specified managed policy is attached to. You
   * can use the optional EntityFilter parameter to limit the results to a particular type of entity
   * (users, groups, or roles). For example, to list only the roles that are attached to the
   * specified policy, set EntityFilter to Role. You can paginate the results using the MaxItems and
   * Marker parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEntitiesForPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEntitiesForPolicy(
    request: Operations.ListEntitiesForPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEntitiesForPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListEntitiesForPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListEntitiesForPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEntitiesForPolicyError,
      },
      options,
    );
  }

  /**
   * List Instance Profile Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified IAM instance profile. The returned list of
   * tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the
   * IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInstanceProfileTagsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceProfileTags(
    request: Operations.ListInstanceProfileTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListInstanceProfileTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListInstanceProfileTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListInstanceProfileTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListInstanceProfileTagsError,
      },
      options,
    );
  }

  /**
   * List MFADevice Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA)
   * device. The returned list of tags is sorted by tag key. For more information about tagging, see
   * Tagging IAM resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListMfaDeviceTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMfaDeviceTags(
    request: Operations.ListMfaDeviceTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListMfaDeviceTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListMFADeviceTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListMfaDeviceTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListMfaDeviceTagsError,
      },
      options,
    );
  }

  /**
   * List Open IDConnect Provider Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity
   * provider. The returned list of tags is sorted by tag key. For more information, see About web
   * identity federation. For more information about tagging, see Tagging IAM resources in the IAM
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListOpenIdConnectProviderTagsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOpenIdConnectProviderTags(
    request: Operations.ListOpenIdConnectProviderTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListOpenIdConnectProviderTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListOpenIDConnectProviderTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListOpenIdConnectProviderTagsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListOpenIdConnectProviderTagsError,
      },
      options,
    );
  }

  /**
   * List Organizations Features
   *
   * @remarks
   * Lists the centralized root access features enabled for your organization. For more information,
   * see Centrally manage root access for member accounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListOrganizationsFeaturesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOrganizationsFeatures(
    request: Operations.ListOrganizationsFeaturesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListOrganizationsFeaturesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListOrganizationsFeatures"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListOrganizationsFeaturesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListOrganizationsFeaturesError,
      },
      options,
    );
  }

  /**
   * List Policies Granting Service Access
   *
   * @remarks
   * Retrieves a list of policies that the IAM identity (user, group, or role) can use to access
   * each specified service. This operation does not use other policy types when determining whether
   * a resource could access a service. These other policy types include resource-based policies,
   * access control lists, Organizations policies, IAM permissions boundaries, and STS assume role
   * policies. It only applies permissions policy logic. For more about the evaluation of policy
   * types, see Evaluating policies in the IAM User Guide. The list of policies returned by the
   * operation depends on the ARN of the identity that you provide. User – The list of policies
   * includes the managed and inline policies that are attached to the user directly. The list also
   * includes any additional managed and inline policies that are attached to the group to which the
   * user belongs. Group – The list of policies includes only the managed and inline policies that
   * are attached to the group directly. Policies that are attached to the group’s user are not
   * included. Role – The list of policies includes only the managed and inline policies that are
   * attached to the role. For each managed policy, this operation returns the ARN and
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPoliciesGrantingServiceAccessError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPoliciesGrantingServiceAccess(
    request: Operations.ListPoliciesGrantingServiceAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPoliciesGrantingServiceAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListPoliciesGrantingServiceAccess"),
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
              schema: actionListPoliciesGrantingServiceAccessRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPoliciesGrantingServiceAccessError,
      },
      options,
    );
  }

  /**
   * List Policy Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified IAM customer managed policy. The returned
   * list of tags is sorted by tag key. For more information about tagging, see Tagging IAM
   * resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPolicyTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPolicyTags(
    request: Operations.ListPolicyTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPolicyTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListPolicyTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListPolicyTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPolicyTagsError,
      },
      options,
    );
  }

  /**
   * List Profiles
   *
   * @remarks
   * Lists all profiles in the authenticated account and Amazon Web Services Region. Required
   * permissions: rolesanywhere:ListProfiles.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListProfilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfiles(
    request: Operations.ListProfilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProfilesResponse, Operations.ListProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/profiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProfilesResponseSchema },
        errorFactory: Operations.ListProfilesError,
      },
      options,
    );
  }

  /**
   * List Role Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified role. The returned list of tags is sorted by
   * tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRoleTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoleTags(
    request: Operations.ListRoleTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRoleTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListRoleTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListRoleTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRoleTagsError,
      },
      options,
    );
  }

  /**
   * List SAMLProvider Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified Security Assertion Markup Language (SAML)
   * identity provider. The returned list of tags is sorted by tag key. For more information, see
   * About SAML 2.0-based federation. For more information about tagging, see Tagging IAM resources
   * in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSamlProviderTagsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSamlProviderTags(
    request: Operations.ListSamlProviderTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListSamlProviderTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListSAMLProviderTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListSamlProviderTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListSamlProviderTagsError,
      },
      options,
    );
  }

  /**
   * List Server Certificate Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified IAM server certificate. The returned list of
   * tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the
   * IAM User Guide. For certificates in a Region supported by Certificate Manager (ACM), we
   * recommend that you don't use IAM server certificates. Instead, use ACM to provision, manage,
   * and deploy your server certificates. For more information about IAM server certificates,
   * Working with server certificates in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListServerCertificateTagsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServerCertificateTags(
    request: Operations.ListServerCertificateTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListServerCertificateTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListServerCertificateTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListServerCertificateTagsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListServerCertificateTagsError,
      },
      options,
    );
  }

  /**
   * List Subjects
   *
   * @remarks
   * Lists the subjects in the authenticated account and Amazon Web Services Region. Required
   * permissions: rolesanywhere:ListSubjects.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSubjectsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubjects(
    request: Operations.ListSubjectsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSubjectsResponse, Operations.ListSubjectsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/subjects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSubjectsResponseSchema },
        errorFactory: Operations.ListSubjectsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags attached to the resource. Required permissions:
   * rolesanywhere:ListTagsForResource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Trust Anchors
   *
   * @remarks
   * Lists the trust anchors in the authenticated account and Amazon Web Services Region. Required
   * permissions: rolesanywhere:ListTrustAnchors.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTrustAnchorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTrustAnchors(
    request: Operations.ListTrustAnchorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTrustAnchorsResponse, Operations.ListTrustAnchorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/trustanchors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "pageSize", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTrustAnchorsResponseSchema },
        errorFactory: Operations.ListTrustAnchorsError,
      },
      options,
    );
  }

  /**
   * List User Tags
   *
   * @remarks
   * Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted
   * by tag key. For more information about tagging, see Tagging IAM resources in the IAM User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListUserTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserTags(
    request: Operations.ListUserTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListUserTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListUserTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListUserTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListUserTagsError,
      },
      options,
    );
  }

  /**
   * Put Account Properties
   *
   * @remarks
   * Sets account-level properties for the caller's Amazon Web Services account. Account properties
   * are configuration settings that control account-wide IAM features such as Role Manager. Specify
   * properties as key-value pairs in Namespace/PropertyName format. All properties in a single
   * request must belong to the same namespace. Use GetAccountProperties to view the current
   * properties.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAccountPropertiesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccountProperties(
    request: Operations.PutAccountPropertiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutAccountPropertiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutAccountProperties"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutAccountPropertiesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutAccountPropertiesError,
      },
      options,
    );
  }

  /**
   * Put Attribute Mapping
   *
   * @remarks
   * Put an entry in the attribute mapping rules that will be enforced by a given profile. A mapping
   * specifies a certificate field and one or more specifiers that have contextual meanings.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAttributeMappingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAttributeMapping(
    request: Operations.PutAttributeMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<PutAttributeMappingResponse, Operations.PutAttributeMappingError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/profiles/{profileId}/mappings",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "profileId", value: request.profileId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => profilesMappingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putAttributeMappingResponseSchema },
        errorFactory: Operations.PutAttributeMappingError,
      },
      options,
    );
  }

  /**
   * Put Notification Settings
   *
   * @remarks
   * Attaches a list of notification settings to a trust anchor. A notification setting includes
   * information such as event name, threshold, status of the notification setting, and the channel
   * to notify. Required permissions: rolesanywhere:PutNotificationSettings.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutNotificationSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putNotificationSettings(
    request: Operations.PutNotificationSettingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutNotificationSettingsResponse, Operations.PutNotificationSettingsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/put-notifications-settings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putNotificationsSettingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putNotificationSettingsResponseSchema },
        errorFactory: Operations.PutNotificationSettingsError,
      },
      options,
    );
  }

  /**
   * Put Role Permissions Boundary
   *
   * @remarks
   * Adds or updates the policy that is specified as the IAM role's permissions boundary. You can
   * use an Amazon Web Services managed policy or a customer managed policy to set the boundary for
   * a role. Use the boundary to control the maximum permissions that the role can have. Setting a
   * permissions boundary is an advanced feature that can affect the permissions for the role. You
   * cannot set the boundary for a service-linked role. Policies used as permissions boundaries do
   * not provide permissions. You must also attach a permissions policy to the role. To learn how
   * the effective permissions for a role are evaluated, see IAM JSON policy evaluation logic in the
   * IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutRolePermissionsBoundaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRolePermissionsBoundary(
    request: Operations.PutRolePermissionsBoundaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutRolePermissionsBoundaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutRolePermissionsBoundary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPutRolePermissionsBoundaryRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutRolePermissionsBoundaryError,
      },
      options,
    );
  }

  /**
   * Put User Permissions Boundary
   *
   * @remarks
   * Adds or updates the policy that is specified as the IAM user's permissions boundary. You can
   * use an Amazon Web Services managed policy or a customer managed policy to set the boundary for
   * a user. Use the boundary to control the maximum permissions that the user can have. Setting a
   * permissions boundary is an advanced feature that can affect the permissions for the user.
   * Policies that are used as permissions boundaries do not provide permissions. You must also
   * attach a permissions policy to the user. To learn how the effective permissions for a user are
   * evaluated, see IAM JSON policy evaluation logic in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutUserPermissionsBoundaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putUserPermissionsBoundary(
    request: Operations.PutUserPermissionsBoundaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutUserPermissionsBoundaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutUserPermissionsBoundary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPutUserPermissionsBoundaryRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutUserPermissionsBoundaryError,
      },
      options,
    );
  }

  /**
   * Remove Client IDFrom Open IDConnect Provider
   *
   * @remarks
   * Removes the specified client ID (also known as audience) from the list of client IDs registered
   * for the specified IAM OpenID Connect (OIDC) provider resource object. This operation is
   * idempotent; it does not fail or return an error if you try to remove a client ID that does not
   * exist.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveClientIdFromOpenIdConnectProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeClientIdFromOpenIdConnectProvider(
    request: Operations.RemoveClientIdFromOpenIdConnectProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveClientIdFromOpenIdConnectProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveClientIDFromOpenIDConnectProvider"),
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
              schema: actionRemoveClientIdFromOpenIdConnectProviderRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveClientIdFromOpenIdConnectProviderError,
      },
      options,
    );
  }

  /**
   * Reset Notification Settings
   *
   * @remarks
   * Resets the custom notification setting to IAM Roles Anywhere default setting. Required
   * permissions: rolesanywhere:ResetNotificationSettings.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResetNotificationSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetNotificationSettings(
    request: Operations.ResetNotificationSettingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResetNotificationSettingsResponse, Operations.ResetNotificationSettingsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi(
          "/reset-notifications-settings",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resetNotificationsSettingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resetNotificationSettingsResponseSchema },
        errorFactory: Operations.ResetNotificationSettingsError,
      },
      options,
    );
  }

  /**
   * Resync MFADevice
   *
   * @remarks
   * Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services
   * servers. For more information about creating and working with virtual MFA devices, see Using a
   * virtual MFA device in the IAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResyncMfaDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resyncMfaDevice(
    request: Operations.ResyncMfaDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ResyncMfaDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResyncMFADevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResyncMfaDeviceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ResyncMfaDeviceError,
      },
      options,
    );
  }

  /**
   * Send Delegation Token
   *
   * @remarks
   * Sends the exchange token for an accepted delegation request. The exchange token is sent to the
   * partner via an asynchronous notification channel, established by the partner. The delegation
   * request must be in the ACCEPTED state when calling this API. After the SendDelegationToken API
   * call is successful, the request transitions to a FINALIZED state and cannot be rolled back.
   * However, a user may reject an accepted request before the SendDelegationToken API is called.
   * For more details, see Managing Permissions for Delegation Requests.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendDelegationTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendDelegationToken(
    request: Operations.SendDelegationTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SendDelegationTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SendDelegationToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSendDelegationTokenRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SendDelegationTokenError,
      },
      options,
    );
  }

  /**
   * Set Default Policy Version
   *
   * @remarks
   * Sets the specified version of the specified policy as the policy's default (operative) version.
   * This operation affects all users, groups, and roles that the policy is attached to. To list the
   * users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. For
   * information about managed policies, see Managed policies and inline policies in the IAM User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetDefaultPolicyVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setDefaultPolicyVersion(
    request: Operations.SetDefaultPolicyVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetDefaultPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetDefaultPolicyVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetDefaultPolicyVersionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetDefaultPolicyVersionError,
      },
      options,
    );
  }

  /**
   * Set Security Token Service Preferences
   *
   * @remarks
   * Sets the specified version of the global endpoint token as the token version used for the
   * Amazon Web Services account. By default, Security Token Service (STS) is available as a global
   * service, and all STS requests go to a single endpoint at https://sts.amazonaws.com. Amazon Web
   * Services recommends using Regional STS endpoints to reduce latency, build in redundancy, and
   * increase session token availability. For information about Regional endpoints for STS, see
   * Security Token Service endpoints and quotas in the Amazon Web Services General Reference. If
   * you make an STS call to the global endpoint, the resulting session tokens might be valid in
   * some Regions but not others. It depends on the version that is set in this operation. Version 1
   * tokens are valid only in Amazon Web Services Regions that are available by default. These
   * tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2
   * tokens are valid in all Regions. However, version 2 tokens are longer and might affect systems
   * where you temporarily store tokens. For information, see Activating and deactivating STS in an
   * Amazon Web Services Region in the IAM User Guide. To view the current session token
   *
   * @returns Success
   *
   * @throws {@link Operations.SetSecurityTokenServicePreferencesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setSecurityTokenServicePreferences(
    request: Operations.SetSecurityTokenServicePreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetSecurityTokenServicePreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetSecurityTokenServicePreferences"),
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
              schema: actionSetSecurityTokenServicePreferencesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetSecurityTokenServicePreferencesError,
      },
      options,
    );
  }

  /**
   * Simulate Custom Policy
   *
   * @remarks
   * Simulate how a set of IAM policies and optionally a resource-based policy works with a list of
   * API operations and Amazon Web Services resources to determine the policies' effective
   * permissions. The policies are provided as strings. The simulation does not perform the API
   * operations; it only checks the authorization to determine if the simulated policies allow or
   * deny the operations. You can simulate resources that don't exist in your account. If you want
   * to simulate existing policies that are attached to an IAM user, group, or role, use
   * SimulatePrincipalPolicy instead. Context keys are variables that are maintained by Amazon Web
   * Services and its services and which provide details about the context of an API query request.
   * You can use the Condition element of an IAM policy to evaluate context keys. To get the list of
   * context keys that the policies require for correct simulation, use
   * GetContextKeysForCustomPolicy. If the output is long, you can use MaxItems and Marker
   * parameters to paginate the results. The IAM policy simulator evaluates statements in
   * identity-based policies, service control policies (SCPs) including their condition keys and
   * resource scoping, and the inputs that you
   *
   * @returns Success
   *
   * @throws {@link Operations.SimulateCustomPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  simulateCustomPolicy(
    request: Operations.SimulateCustomPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SimulateCustomPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SimulateCustomPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSimulateCustomPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SimulateCustomPolicyError,
      },
      options,
    );
  }

  /**
   * Simulate Principal Policy
   *
   * @remarks
   * Simulate how a set of IAM policies attached to an IAM entity works with a list of API
   * operations and Amazon Web Services resources to determine the policies' effective permissions.
   * The entity can be an IAM user, group, or role. If you specify a user, then the simulation also
   * includes all of the policies that are attached to groups that the user belongs to. You can
   * simulate resources that don't exist in your account. You can optionally include a list of one
   * or more additional policies specified as strings to include in the simulation. If you want to
   * simulate only policies specified as strings, use SimulateCustomPolicy instead. You can also
   * optionally include one resource-based policy to be evaluated with each of the resources
   * included in the simulation for IAM users only. The simulation does not perform the API
   * operations; it only checks the authorization to determine if the simulated policies allow or
   * deny the operations. For cross-account simulations, EvalDecisionDetails returns the decision
   * for each policy type (identity-based policy, resource-based policy, and permissions boundary).
   * This helps you identify which policy type is responsible for an allow or deny decision when
   * polic
   *
   * @returns Success
   *
   * @throws {@link Operations.SimulatePrincipalPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  simulatePrincipalPolicy(
    request: Operations.SimulatePrincipalPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SimulatePrincipalPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SimulatePrincipalPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSimulatePrincipalPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SimulatePrincipalPolicyError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Attaches tags to a resource. Required permissions: rolesanywhere:TagResource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagResourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from the resource. Required permissions: rolesanywhere:UntagResource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsIdentityAndAccessManagementCrlApi("/UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => untagResourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Assume Role Policy
   *
   * @remarks
   * Updates the policy that grants an IAM entity permission to assume a role. This is typically
   * referred to as the "role trust policy". For more information about roles, see Using roles to
   * delegate permissions and federate identities.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAssumeRolePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAssumeRolePolicy(
    request: Operations.UpdateAssumeRolePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateAssumeRolePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateAssumeRolePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateAssumeRolePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateAssumeRolePolicyError,
      },
      options,
    );
  }

  /**
   * Update Open IDConnect Provider Thumbprint
   *
   * @remarks
   * Replaces the existing list of server certificate thumbprints associated with an OpenID Connect
   * (OIDC) provider resource object with a new list of thumbprints. The list that you pass with
   * this operation completely replaces the existing list of thumbprints. (The lists are not
   * merged.) Typically, you need to update a thumbprint only when the identity provider certificate
   * changes, which occurs rarely. However, if the provider's certificate does change, any attempt
   * to assume an IAM role that specifies the OIDC provider as a principal fails until the
   * certificate thumbprint is updated. Amazon Web Services secures communication with OIDC identity
   * providers (IdPs) using our library of trusted root certificate authorities (CAs) to verify the
   * JSON Web Key Set (JWKS) endpoint's TLS certificate. If your OIDC IdP relies on a certificate
   * that is not signed by one of these trusted CAs, only then we secure communication using the
   * thumbprints set in the IdP's configuration. Trust for the OIDC provider is derived from the
   * provider certificate and is validated by the thumbprint. Therefore, it is best to limit access
   * to the UpdateOpenIDConnectProviderThumbprint operation to highly privileged users.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateOpenIdConnectProviderThumbprintError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOpenIdConnectProviderThumbprint(
    request: Operations.UpdateOpenIdConnectProviderThumbprintRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateOpenIdConnectProviderThumbprintError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateOpenIDConnectProviderThumbprint"),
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
              schema: actionUpdateOpenIdConnectProviderThumbprintRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateOpenIdConnectProviderThumbprintError,
      },
      options,
    );
  }

  /**
   * Update Role Description
   *
   * @remarks
   * Use UpdateRole instead. Modifies only the description of a role. This operation performs the
   * same function as the Description parameter in the UpdateRole operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRoleDescriptionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoleDescription(
    request: Operations.UpdateRoleDescriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateRoleDescriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateRoleDescription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateRoleDescriptionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateRoleDescriptionError,
      },
      options,
    );
  }

  /**
   * Upload SSHPublic Key
   *
   * @remarks
   * Uploads an SSH public key and associates it with the specified IAM user. The SSH public key
   * uploaded by this operation can be used only for authenticating the associated IAM user to an
   * CodeCommit repository. For more information about using SSH keys to authenticate to an
   * CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UploadSshPublicKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  uploadSshPublicKey(
    request: Operations.UploadSshPublicKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UploadSshPublicKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UploadSSHPublicKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUploadSshPublicKeyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UploadSshPublicKeyError,
      },
      options,
    );
  }

  /**
   * Upload Server Certificate
   *
   * @remarks
   * Uploads a server certificate entity for the Amazon Web Services account. The server certificate
   * entity includes a public key certificate, a private key, and an optional certificate chain,
   * which should all be PEM-encoded. We recommend that you use Certificate Manager to provision,
   * manage, and deploy your server certificates. With ACM you can request a certificate, deploy it
   * to Amazon Web Services resources, and let ACM handle certificate renewals for you. Certificates
   * provided by ACM are free. For more information about using ACM, see the Certificate Manager
   * User Guide. For more information about working with server certificates, see Working with
   * server certificates in the IAM User Guide. This topic includes a list of Amazon Web Services
   * services that can use the server certificates that you manage with IAM. For information about
   * the number of server certificates you can upload, see IAM and STS quotas in the IAM User Guide.
   * Because the body of the public key certificate, private key, and the certificate chain can be
   * large, you should use POST rather than GET when calling UploadServerCertificate. For
   * information about setting up signatures and authorization through the API, see Signi
   *
   * @returns Success
   *
   * @throws {@link Operations.UploadServerCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  uploadServerCertificate(
    request: Operations.UploadServerCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UploadServerCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UploadServerCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUploadServerCertificateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UploadServerCertificateError,
      },
      options,
    );
  }

  /**
   * Upload Signing Certificate
   *
   * @remarks
   * Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon
   * Web Services services require you to use certificates to validate requests that are signed with
   * a corresponding private key. When you upload the certificate, its default status is Active. For
   * information about when you would use an X.509 signing certificate, see Managing server
   * certificates in IAM in the IAM User Guide. If the UserName is not specified, the IAM user name
   * is determined implicitly based on the Amazon Web Services access key ID used to sign the
   * request. This operation works for access keys under the Amazon Web Services account.
   * Consequently, you can use this operation to manage Amazon Web Services account root user
   * credentials even if the Amazon Web Services account has no associated users. Because the body
   * of an X.509 certificate can be large, you should use POST rather than GET when calling
   * UploadSigningCertificate. For information about setting up signatures and authorization through
   * the API, see Signing Amazon Web Services API requests in the Amazon Web Services General
   * Reference. For general information about using the Query API with IAM, see Making query
   * requests in t
   *
   * @returns Success
   *
   * @throws {@link Operations.UploadSigningCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIamError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  uploadSigningCertificate(
    request: Operations.UploadSigningCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UploadSigningCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UploadSigningCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionUploadSigningCertificateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UploadSigningCertificateError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcquireRoleRequestParams = {
    body2: ActionAcquireRoleRequest;
  };

  export class AcquireRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcquireRoleError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AddClientIdToOpenIdConnectProviderRequestParams = {
    body2: ActionAddClientIdToOpenIdConnectProviderRequest;
  };

  export class AddClientIdToOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddClientIdToOpenIdConnectProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssumeRoleRequestParams = {
    body2: ActionAssumeRoleRequest;
  };

  export class AssumeRoleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssumeRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type AssumeRoleWithSamlRequestParams = {
    body2: ActionAssumeRoleWithSamlRequest;
  };

  export class AssumeRoleWithSamlError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssumeRoleWithSamlError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type AssumeRoleWithWebIdentityRequestParams = {
    body2: ActionAssumeRoleWithWebIdentityRequest;
  };

  export class AssumeRoleWithWebIdentityError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssumeRoleWithWebIdentityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type AssumeRootRequestParams = {
    body2: ActionAssumeRootRequest;
  };

  export class AssumeRootError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssumeRootError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type ChangePasswordRequestParams = {
    body2: ActionChangePasswordRequest;
  };

  export class ChangePasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ChangePasswordError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateAccountAliasRequestParams = {
    body2: ActionCreateAccountAliasRequest;
  };

  export class CreateAccountAliasError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccountAliasError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateProfileRequest = {
    body?: ProfilesRequest;
  };

  export class CreateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfileError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateServiceLinkedRoleRequestParams = {
    body2: ActionCreateServiceLinkedRoleRequest;
  };

  export class CreateServiceLinkedRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateServiceLinkedRoleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateTrustAnchorRequest = {
    body?: TrustanchorsRequest;
  };

  export class CreateTrustAnchorError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrustAnchorError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeactivateMfaDeviceRequestParams = {
    body2: ActionDeactivateMfaDeviceRequest;
  };

  export class DeactivateMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeactivateMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DecodeAuthorizationMessageRequestParams = {
    body2: ActionDecodeAuthorizationMessageRequest;
  };

  export class DecodeAuthorizationMessageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DecodeAuthorizationMessageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAccountAliasRequestParams = {
    body2: ActionDeleteAccountAliasRequest;
  };

  export class DeleteAccountAliasError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountAliasError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAttributeMappingRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
    /** Fields (x509Subject, x509Issuer and x509SAN) within X.509 certificates. */
    certificateField: string;
    /** A list of specifiers of a certificate field; for example, CN, OU, UID from a Subject. */
    specifiers?: string[];
  };

  export class DeleteAttributeMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAttributeMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteRolePermissionsBoundaryRequestParams = {
    body2: ActionDeleteRolePermissionsBoundaryRequest;
  };

  export class DeleteRolePermissionsBoundaryError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRolePermissionsBoundaryError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteServiceLinkedRoleRequestParams = {
    body2: ActionDeleteServiceLinkedRoleRequest;
  };

  export class DeleteServiceLinkedRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceLinkedRoleError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPermissionsBoundaryRequestParams = {
    body2: ActionDeleteUserPermissionsBoundaryRequest;
  };

  export class DeleteUserPermissionsBoundaryError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPermissionsBoundaryError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableOrganizationsRootCredentialsManagementRequest = {
    body2: ActionDisableOrganizationsRootCredentialsManagementRequest;
  };

  export class DisableOrganizationsRootCredentialsManagementError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableOrganizationsRootCredentialsManagementError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableOrganizationsRootSessionsRequest = {
    body2: ActionDisableOrganizationsRootSessionsRequest;
  };

  export class DisableOrganizationsRootSessionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableOrganizationsRootSessionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableOutboundWebIdentityFederationRequest = {
    body2: ActionDisableOutboundWebIdentityFederationRequest;
  };

  export class DisableOutboundWebIdentityFederationError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableOutboundWebIdentityFederationError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EnableOrganizationsRootCredentialsManagementRequest = {
    body2: ActionEnableOrganizationsRootCredentialsManagementRequest;
  };

  export class EnableOrganizationsRootCredentialsManagementError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableOrganizationsRootCredentialsManagementError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EnableOrganizationsRootSessionsRequest = {
    body2: ActionEnableOrganizationsRootSessionsRequest;
  };

  export class EnableOrganizationsRootSessionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableOrganizationsRootSessionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EnableOutboundWebIdentityFederationRequest = {
    body2: ActionEnableOutboundWebIdentityFederationRequest;
  };

  export class EnableOutboundWebIdentityFederationError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableOutboundWebIdentityFederationError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type GenerateCredentialReportRequest = {
    body2: ActionGenerateCredentialReportRequest;
  };

  export class GenerateCredentialReportError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GenerateCredentialReportError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GenerateOrganizationsAccessReportRequestParams = {
    body2: ActionGenerateOrganizationsAccessReportRequest;
  };

  export class GenerateOrganizationsAccessReportError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GenerateOrganizationsAccessReportError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type GetAccessKeyInfoRequestParams = {
    body2: ActionGetAccessKeyInfoRequest;
  };

  export type GetAccessKeyLastUsedRequestParams = {
    body2: ActionGetAccessKeyLastUsedRequest;
  };

  export type GetAccountAuthorizationDetailsRequestParams = {
    body2: ActionGetAccountAuthorizationDetailsRequest;
  };

  export class GetAccountAuthorizationDetailsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountAuthorizationDetailsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAccountPropertiesRequest = {
    body2: ActionGetAccountPropertiesRequest;
  };

  export class GetAccountPropertiesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountPropertiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAccountSummaryRequest = {
    body2: ActionGetAccountSummaryRequest;
  };

  export class GetAccountSummaryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountSummaryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetCallerIdentityRequest = {
    body2: ActionGetCallerIdentityRequest;
  };

  export type GetContextKeysForCustomPolicyRequestParams = {
    body2: ActionGetContextKeysForCustomPolicyRequest;
  };

  export class GetContextKeysForCustomPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetContextKeysForCustomPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetContextKeysForPrincipalPolicyRequestParams = {
    body2: ActionGetContextKeysForPrincipalPolicyRequest;
  };

  export class GetContextKeysForPrincipalPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetContextKeysForPrincipalPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCredentialReportRequest = {
    body2: ActionGetCredentialReportRequest;
  };

  export class GetCredentialReportError extends ApiError {
    declare readonly payload:
      | Declared<"error410", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCredentialReportError> = [
      { on: 410, kind: "error410", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDelegatedAccessTokenRequestParams = {
    body2: ActionGetDelegatedAccessTokenRequest;
  };

  export class GetDelegatedAccessTokenError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDelegatedAccessTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetFederationTokenRequestParams = {
    body2: ActionGetFederationTokenRequest;
  };

  export class GetFederationTokenError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetFederationTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetHumanReadableSummaryRequestParams = {
    body2: ActionGetHumanReadableSummaryRequest;
  };

  export class GetHumanReadableSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHumanReadableSummaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetOrganizationsAccessReportRequestParams = {
    body2: ActionGetOrganizationsAccessReportRequest;
  };

  export class GetOrganizationsAccessReportError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOrganizationsAccessReportError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetOutboundWebIdentityFederationInfoRequest = {
    body2: ActionGetOutboundWebIdentityFederationInfoRequest;
  };

  export class GetOutboundWebIdentityFederationInfoError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOutboundWebIdentityFederationInfoError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetRoleTemplateVersionRequestParams = {
    body2: ActionGetRoleTemplateVersionRequest;
  };

  export class GetRoleTemplateVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoleTemplateVersionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetServiceLinkedRoleDeletionStatusRequestParams = {
    body2: ActionGetServiceLinkedRoleDeletionStatusRequest;
  };

  export class GetServiceLinkedRoleDeletionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceLinkedRoleDeletionStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetSessionTokenRequestParams = {
    body2: ActionGetSessionTokenRequest;
  };

  export class GetSessionTokenError extends ApiError {
    declare readonly payload: Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionTokenError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetSubjectRequest = {
    /** The unique identifier of the subject. */
    subjectId: string;
  };

  export class GetSubjectError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubjectError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
    ];
  }

  export type GetWebIdentityTokenRequestParams = {
    body2: ActionGetWebIdentityTokenRequest;
  };

  export class GetWebIdentityTokenError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetWebIdentityTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type ImportCrl2Request = {
    body?: CrlsRequest;
  };

  export class ImportCrl2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportCrl2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAccountAliasesRequestParams = {
    body2: ActionListAccountAliasesRequest;
  };

  export class ListAccountAliasesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountAliasesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAttachedGroupPoliciesRequestParams = {
    body2: ActionListAttachedGroupPoliciesRequest;
  };

  export class ListAttachedGroupPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachedGroupPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAttachedRolePoliciesRequestParams = {
    body2: ActionListAttachedRolePoliciesRequest;
  };

  export class ListAttachedRolePoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachedRolePoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAttachedUserPoliciesRequestParams = {
    body2: ActionListAttachedUserPoliciesRequest;
  };

  export class ListAttachedUserPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachedUserPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListCrls2Request = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListCrls2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCrls2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListEntitiesForPolicyRequestParams = {
    body2: ActionListEntitiesForPolicyRequest;
  };

  export class ListEntitiesForPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEntitiesForPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListInstanceProfileTagsRequestParams = {
    body2: ActionListInstanceProfileTagsRequest;
  };

  export class ListInstanceProfileTagsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceProfileTagsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListMfaDeviceTagsRequestParams = {
    body2: ActionListMfaDeviceTagsRequest;
  };

  export class ListMfaDeviceTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMfaDeviceTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListOpenIdConnectProviderTagsRequestParams = {
    body2: ActionListOpenIdConnectProviderTagsRequest;
  };

  export class ListOpenIdConnectProviderTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOpenIdConnectProviderTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListOrganizationsFeaturesRequest = {
    body2: ActionListOrganizationsFeaturesRequest;
  };

  export class ListOrganizationsFeaturesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListOrganizationsFeaturesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPoliciesGrantingServiceAccessRequestParams = {
    body2: ActionListPoliciesGrantingServiceAccessRequest;
  };

  export class ListPoliciesGrantingServiceAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPoliciesGrantingServiceAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListPolicyTagsRequestParams = {
    body2: ActionListPolicyTagsRequest;
  };

  export class ListPolicyTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPolicyTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListProfilesRequest = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfilesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListRoleTagsRequestParams = {
    body2: ActionListRoleTagsRequest;
  };

  export class ListRoleTagsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRoleTagsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSamlProviderTagsRequestParams = {
    body2: ActionListSamlProviderTagsRequest;
  };

  export class ListSamlProviderTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSamlProviderTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListServerCertificateTagsRequestParams = {
    body2: ActionListServerCertificateTagsRequest;
  };

  export class ListServerCertificateTagsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListServerCertificateTagsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSubjectsRequest = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListSubjectsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubjectsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListTagsForResourceRequest = {
    /** The ARN of the resource. */
    resourceArn: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListTrustAnchorsRequest = {
    /**
     * A token that indicates where the output should continue from, if a previous request did not
     * show all results. To get the next results, make the request again with this value.
     */
    nextToken?: string;
    /** The number of resources in the paginated list. */
    pageSize?: number;
  };

  export class ListTrustAnchorsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrustAnchorsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListUserTagsRequestParams = {
    body2: ActionListUserTagsRequest;
  };

  export class ListUserTagsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListUserTagsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAccountPropertiesRequestParams = {
    body2: ActionPutAccountPropertiesRequest;
  };

  export class PutAccountPropertiesError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountPropertiesError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAttributeMappingRequest = {
    /** The unique identifier of the profile. */
    profileId: string;
    body?: ProfilesMappingsRequest;
  };

  export class PutAttributeMappingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAttributeMappingError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutNotificationSettingsRequest = {
    body?: PutNotificationsSettingsRequest;
  };

  export class PutNotificationSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutNotificationSettingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutRolePermissionsBoundaryRequestParams = {
    body2: ActionPutRolePermissionsBoundaryRequest;
  };

  export class PutRolePermissionsBoundaryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRolePermissionsBoundaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutUserPermissionsBoundaryRequestParams = {
    body2: ActionPutUserPermissionsBoundaryRequest;
  };

  export class PutUserPermissionsBoundaryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutUserPermissionsBoundaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveClientIdFromOpenIdConnectProviderRequestParams = {
    body2: ActionRemoveClientIdFromOpenIdConnectProviderRequest;
  };

  export class RemoveClientIdFromOpenIdConnectProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveClientIdFromOpenIdConnectProviderError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResetNotificationSettingsRequest = {
    body?: ResetNotificationsSettingsRequest;
  };

  export class ResetNotificationSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetNotificationSettingsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ResyncMfaDeviceRequestParams = {
    body2: ActionResyncMfaDeviceRequest;
  };

  export class ResyncMfaDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResyncMfaDeviceError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SendDelegationTokenRequestParams = {
    body2: ActionSendDelegationTokenRequest;
  };

  export class SendDelegationTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendDelegationTokenError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetDefaultPolicyVersionRequestParams = {
    body2: ActionSetDefaultPolicyVersionRequest;
  };

  export class SetDefaultPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetDefaultPolicyVersionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetSecurityTokenServicePreferencesRequestParams = {
    body2: ActionSetSecurityTokenServicePreferencesRequest;
  };

  export class SetSecurityTokenServicePreferencesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetSecurityTokenServicePreferencesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SimulateCustomPolicyRequestParams = {
    body2: ActionSimulateCustomPolicyRequest;
  };

  export class SimulateCustomPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SimulateCustomPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SimulatePrincipalPolicyRequestParams = {
    body2: ActionSimulatePrincipalPolicyRequest;
  };

  export class SimulatePrincipalPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SimulatePrincipalPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    body?: TagResourceRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyTagsException", TooManyTagsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "tooManyTagsException", decode: { kind: "json", schema: tooManyTagsExceptionSchema } },
    ];
  }

  export type UntagResourceRequestParams = {
    body?: UntagResourceRequest;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAssumeRolePolicyRequestParams = {
    body2: ActionUpdateAssumeRolePolicyRequest;
  };

  export class UpdateAssumeRolePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssumeRolePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateOpenIdConnectProviderThumbprintRequestParams = {
    body2: ActionUpdateOpenIdConnectProviderThumbprintRequest;
  };

  export class UpdateOpenIdConnectProviderThumbprintError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOpenIdConnectProviderThumbprintError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRoleDescriptionRequestParams = {
    body2: ActionUpdateRoleDescriptionRequest;
  };

  export class UpdateRoleDescriptionError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoleDescriptionError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UploadSshPublicKeyRequestParams = {
    body2: ActionUploadSshPublicKeyRequest;
  };

  export class UploadSshPublicKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UploadSshPublicKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UploadServerCertificateRequestParams = {
    body2: ActionUploadServerCertificateRequest;
  };

  export class UploadServerCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UploadServerCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UploadSigningCertificateRequestParams = {
    body2: ActionUploadSigningCertificateRequest;
  };

  export class UploadSigningCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UploadSigningCertificateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
