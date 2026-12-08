<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 87 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acquireRole

- **Signature**: `acquireRole(request: Operations.AcquireRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AcquireRoleError>`
- **Wire**: `POST /?Action=AcquireRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.AcquireRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcquireRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcquireRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcquireRoleRequest` | `actionAcquireRoleRequestSchema` | `src/models/action-acquire-role-request.ts` |

### addClientIdToOpenIdConnectProvider

- **Signature**: `addClientIdToOpenIdConnectProvider(request: Operations.AddClientIdToOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AddClientIdToOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=AddClientIDToOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.AddClientIdToOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddClientIdToOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddClientIdToOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddClientIdToOpenIdConnectProviderRequest` | `actionAddClientIdToOpenIdConnectProviderRequestSchema` | `src/models/action-add-client-id-to-open-id-connect-provider-request.ts` |

### assumeRole

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `assumeRole(request: Operations.AssumeRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssumeRoleError>`
- **Wire**: `POST /?Action=AssumeRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.AssumeRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssumeRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssumeRoleRequest` | `actionAssumeRoleRequestSchema` | `src/models/action-assume-role-request.ts` |

### assumeRoleWithSaml

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `assumeRoleWithSaml(request: Operations.AssumeRoleWithSamlRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssumeRoleWithSamlError>`
- **Wire**: `POST /?Action=AssumeRoleWithSAML`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.AssumeRoleWithSamlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeRoleWithSamlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssumeRoleWithSamlRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssumeRoleWithSamlRequest` | `actionAssumeRoleWithSamlRequestSchema` | `src/models/action-assume-role-with-saml-request.ts` |

### assumeRoleWithWebIdentity

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `assumeRoleWithWebIdentity(request: Operations.AssumeRoleWithWebIdentityRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssumeRoleWithWebIdentityError>`
- **Wire**: `POST /?Action=AssumeRoleWithWebIdentity`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.AssumeRoleWithWebIdentityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeRoleWithWebIdentityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssumeRoleWithWebIdentityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssumeRoleWithWebIdentityRequest` | `actionAssumeRoleWithWebIdentityRequestSchema` | `src/models/action-assume-role-with-web-identity-request.ts` |

### assumeRoot

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `assumeRoot(request: Operations.AssumeRootRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssumeRootError>`
- **Wire**: `POST /?Action=AssumeRoot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.AssumeRootError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeRootRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssumeRootRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssumeRootRequest` | `actionAssumeRootRequestSchema` | `src/models/action-assume-root-request.ts` |

### changePassword

- **Signature**: `changePassword(request: Operations.ChangePasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ChangePasswordError>`
- **Wire**: `POST /?Action=ChangePassword`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ChangePasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ChangePasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionChangePasswordRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionChangePasswordRequest` | `actionChangePasswordRequestSchema` | `src/models/action-change-password-request.ts` |

### createAccountAlias

- **Signature**: `createAccountAlias(request: Operations.CreateAccountAliasRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateAccountAliasError>`
- **Wire**: `POST /?Action=CreateAccountAlias`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.CreateAccountAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateAccountAliasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateAccountAliasRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateAccountAliasRequest` | `actionCreateAccountAliasRequestSchema` | `src/models/action-create-account-alias-request.ts` |

### createProfile

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createProfile(request?: Operations.CreateProfileRequest, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Operations.CreateProfileError>`
- **Wire**: `POST /profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.CreateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilesRequest` | `profilesRequestSchema` | `src/models/profiles-request.ts` |
| `ProfileDetailResponse` | `profileDetailResponseSchema` | `src/models/profile-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createServiceLinkedRole

- **Signature**: `createServiceLinkedRole(request: Operations.CreateServiceLinkedRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateServiceLinkedRoleError>`
- **Wire**: `POST /?Action=CreateServiceLinkedRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.CreateServiceLinkedRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateServiceLinkedRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateServiceLinkedRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateServiceLinkedRoleRequest` | `actionCreateServiceLinkedRoleRequestSchema` | `src/models/action-create-service-linked-role-request.ts` |

### createTrustAnchor

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createTrustAnchor(request?: Operations.CreateTrustAnchorRequest, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Operations.CreateTrustAnchorError>`
- **Wire**: `POST /trustanchors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.CreateTrustAnchorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateTrustAnchorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TrustanchorsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustanchorsRequest` | `trustanchorsRequestSchema` | `src/models/trustanchors-request.ts` |
| `TrustAnchorDetailResponse` | `trustAnchorDetailResponseSchema` | `src/models/trust-anchor-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deactivateMfaDevice

- **Signature**: `deactivateMfaDevice(request: Operations.DeactivateMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeactivateMfaDeviceError>`
- **Wire**: `POST /?Action=DeactivateMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DeactivateMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivateMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeactivateMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeactivateMfaDeviceRequest` | `actionDeactivateMfaDeviceRequestSchema` | `src/models/action-deactivate-mfa-device-request.ts` |

### decodeAuthorizationMessage

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `decodeAuthorizationMessage(request: Operations.DecodeAuthorizationMessageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DecodeAuthorizationMessageError>`
- **Wire**: `POST /?Action=DecodeAuthorizationMessage`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DecodeAuthorizationMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DecodeAuthorizationMessageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDecodeAuthorizationMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDecodeAuthorizationMessageRequest` | `actionDecodeAuthorizationMessageRequestSchema` | `src/models/action-decode-authorization-message-request.ts` |

### deleteAccountAlias

- **Signature**: `deleteAccountAlias(request: Operations.DeleteAccountAliasRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteAccountAliasError>`
- **Wire**: `POST /?Action=DeleteAccountAlias`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DeleteAccountAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteAccountAliasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteAccountAliasRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteAccountAliasRequest` | `actionDeleteAccountAliasRequestSchema` | `src/models/action-delete-account-alias-request.ts` |

### deleteAttributeMapping

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAttributeMapping(request: Operations.DeleteAttributeMappingRequest, options?: RequestOptions): ApiPromise<DeleteAttributeMappingResponse, Operations.DeleteAttributeMappingError>`
- **Wire**: `DELETE /profiles/{profileId}/mappings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAttributeMappingResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DeleteAttributeMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteAttributeMappingRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |
| `certificateField` | `query` | `string` | yes |
| `specifiers` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAttributeMappingResponse` | `deleteAttributeMappingResponseSchema` | `src/models/delete-attribute-mapping-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteRolePermissionsBoundary

- **Signature**: `deleteRolePermissionsBoundary(request: Operations.DeleteRolePermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteRolePermissionsBoundaryError>`
- **Wire**: `POST /?Action=DeleteRolePermissionsBoundary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DeleteRolePermissionsBoundaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteRolePermissionsBoundaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRolePermissionsBoundaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRolePermissionsBoundaryRequest` | `actionDeleteRolePermissionsBoundaryRequestSchema` | `src/models/action-delete-role-permissions-boundary-request.ts` |

### deleteServiceLinkedRole

- **Signature**: `deleteServiceLinkedRole(request: Operations.DeleteServiceLinkedRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteServiceLinkedRoleError>`
- **Wire**: `POST /?Action=DeleteServiceLinkedRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DeleteServiceLinkedRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteServiceLinkedRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteServiceLinkedRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteServiceLinkedRoleRequest` | `actionDeleteServiceLinkedRoleRequestSchema` | `src/models/action-delete-service-linked-role-request.ts` |

### deleteUserPermissionsBoundary

- **Signature**: `deleteUserPermissionsBoundary(request: Operations.DeleteUserPermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteUserPermissionsBoundaryError>`
- **Wire**: `POST /?Action=DeleteUserPermissionsBoundary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DeleteUserPermissionsBoundaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteUserPermissionsBoundaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteUserPermissionsBoundaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteUserPermissionsBoundaryRequest` | `actionDeleteUserPermissionsBoundaryRequestSchema` | `src/models/action-delete-user-permissions-boundary-request.ts` |

### disableOrganizationsRootCredentialsManagement

- **Signature**: `disableOrganizationsRootCredentialsManagement(request: Operations.DisableOrganizationsRootCredentialsManagementRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DisableOrganizationsRootCredentialsManagementError>`
- **Wire**: `POST /?Action=DisableOrganizationsRootCredentialsManagement`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DisableOrganizationsRootCredentialsManagementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisableOrganizationsRootCredentialsManagementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableOrganizationsRootCredentialsManagementRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableOrganizationsRootCredentialsManagementRequest` | `actionDisableOrganizationsRootCredentialsManagementRequestSchema` | `src/models/action-disable-organizations-root-credentials-management-request.ts` |

### disableOrganizationsRootSessions

- **Signature**: `disableOrganizationsRootSessions(request: Operations.DisableOrganizationsRootSessionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DisableOrganizationsRootSessionsError>`
- **Wire**: `POST /?Action=DisableOrganizationsRootSessions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DisableOrganizationsRootSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisableOrganizationsRootSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableOrganizationsRootSessionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableOrganizationsRootSessionsRequest` | `actionDisableOrganizationsRootSessionsRequestSchema` | `src/models/action-disable-organizations-root-sessions-request.ts` |

### disableOutboundWebIdentityFederation

- **Signature**: `disableOutboundWebIdentityFederation(request: Operations.DisableOutboundWebIdentityFederationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DisableOutboundWebIdentityFederationError>`
- **Wire**: `POST /?Action=DisableOutboundWebIdentityFederation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.DisableOutboundWebIdentityFederationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisableOutboundWebIdentityFederationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableOutboundWebIdentityFederationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableOutboundWebIdentityFederationRequest` | `actionDisableOutboundWebIdentityFederationRequestSchema` | `src/models/action-disable-outbound-web-identity-federation-request.ts` |

### enableOrganizationsRootCredentialsManagement

- **Signature**: `enableOrganizationsRootCredentialsManagement(request: Operations.EnableOrganizationsRootCredentialsManagementRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EnableOrganizationsRootCredentialsManagementError>`
- **Wire**: `POST /?Action=EnableOrganizationsRootCredentialsManagement`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.EnableOrganizationsRootCredentialsManagementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnableOrganizationsRootCredentialsManagementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableOrganizationsRootCredentialsManagementRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableOrganizationsRootCredentialsManagementRequest` | `actionEnableOrganizationsRootCredentialsManagementRequestSchema` | `src/models/action-enable-organizations-root-credentials-management-request.ts` |

### enableOrganizationsRootSessions

- **Signature**: `enableOrganizationsRootSessions(request: Operations.EnableOrganizationsRootSessionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EnableOrganizationsRootSessionsError>`
- **Wire**: `POST /?Action=EnableOrganizationsRootSessions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.EnableOrganizationsRootSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnableOrganizationsRootSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableOrganizationsRootSessionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableOrganizationsRootSessionsRequest` | `actionEnableOrganizationsRootSessionsRequestSchema` | `src/models/action-enable-organizations-root-sessions-request.ts` |

### enableOutboundWebIdentityFederation

- **Signature**: `enableOutboundWebIdentityFederation(request: Operations.EnableOutboundWebIdentityFederationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EnableOutboundWebIdentityFederationError>`
- **Wire**: `POST /?Action=EnableOutboundWebIdentityFederation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.EnableOutboundWebIdentityFederationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnableOutboundWebIdentityFederationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableOutboundWebIdentityFederationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableOutboundWebIdentityFederationRequest` | `actionEnableOutboundWebIdentityFederationRequestSchema` | `src/models/action-enable-outbound-web-identity-federation-request.ts` |

### generateCredentialReport

- **Signature**: `generateCredentialReport(request: Operations.GenerateCredentialReportRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateCredentialReportError>`
- **Wire**: `POST /?Action=GenerateCredentialReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GenerateCredentialReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateCredentialReportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGenerateCredentialReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGenerateCredentialReportRequest` | `actionGenerateCredentialReportRequestSchema` | `src/models/action-generate-credential-report-request.ts` |

### generateOrganizationsAccessReport

- **Signature**: `generateOrganizationsAccessReport(request: Operations.GenerateOrganizationsAccessReportRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GenerateOrganizationsAccessReportError>`
- **Wire**: `POST /?Action=GenerateOrganizationsAccessReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GenerateOrganizationsAccessReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateOrganizationsAccessReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGenerateOrganizationsAccessReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGenerateOrganizationsAccessReportRequest` | `actionGenerateOrganizationsAccessReportRequestSchema` | `src/models/action-generate-organizations-access-report-request.ts` |

### getAccessKeyInfo

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAccessKeyInfo(request: Operations.GetAccessKeyInfoRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetAccessKeyInfo`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetAccessKeyInfoRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAccessKeyInfoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAccessKeyInfoRequest` | `actionGetAccessKeyInfoRequestSchema` | `src/models/action-get-access-key-info-request.ts` |

### getAccessKeyLastUsed

- **Signature**: `getAccessKeyLastUsed(request: Operations.GetAccessKeyLastUsedRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetAccessKeyLastUsed`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetAccessKeyLastUsedRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAccessKeyLastUsedRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAccessKeyLastUsedRequest` | `actionGetAccessKeyLastUsedRequestSchema` | `src/models/action-get-access-key-last-used-request.ts` |

### getAccountAuthorizationDetails

- **Signature**: `getAccountAuthorizationDetails(request: Operations.GetAccountAuthorizationDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountAuthorizationDetailsError>`
- **Wire**: `POST /?Action=GetAccountAuthorizationDetails`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetAccountAuthorizationDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountAuthorizationDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAccountAuthorizationDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAccountAuthorizationDetailsRequest` | `actionGetAccountAuthorizationDetailsRequestSchema` | `src/models/action-get-account-authorization-details-request.ts` |

### getAccountProperties

- **Signature**: `getAccountProperties(request: Operations.GetAccountPropertiesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountPropertiesError>`
- **Wire**: `POST /?Action=GetAccountProperties`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetAccountPropertiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountPropertiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAccountPropertiesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAccountPropertiesRequest` | `actionGetAccountPropertiesRequestSchema` | `src/models/action-get-account-properties-request.ts` |

### getAccountSummary

- **Signature**: `getAccountSummary(request: Operations.GetAccountSummaryRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountSummaryError>`
- **Wire**: `POST /?Action=GetAccountSummary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetAccountSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountSummaryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAccountSummaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAccountSummaryRequest` | `actionGetAccountSummaryRequestSchema` | `src/models/action-get-account-summary-request.ts` |

### getCallerIdentity

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCallerIdentity(request: Operations.GetCallerIdentityRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetCallerIdentity`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetCallerIdentityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCallerIdentityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCallerIdentityRequest` | `actionGetCallerIdentityRequestSchema` | `src/models/action-get-caller-identity-request.ts` |

### getContextKeysForCustomPolicy

- **Signature**: `getContextKeysForCustomPolicy(request: Operations.GetContextKeysForCustomPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetContextKeysForCustomPolicyError>`
- **Wire**: `POST /?Action=GetContextKeysForCustomPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetContextKeysForCustomPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetContextKeysForCustomPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetContextKeysForCustomPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetContextKeysForCustomPolicyRequest` | `actionGetContextKeysForCustomPolicyRequestSchema` | `src/models/action-get-context-keys-for-custom-policy-request.ts` |

### getContextKeysForPrincipalPolicy

- **Signature**: `getContextKeysForPrincipalPolicy(request: Operations.GetContextKeysForPrincipalPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetContextKeysForPrincipalPolicyError>`
- **Wire**: `POST /?Action=GetContextKeysForPrincipalPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetContextKeysForPrincipalPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetContextKeysForPrincipalPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetContextKeysForPrincipalPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetContextKeysForPrincipalPolicyRequest` | `actionGetContextKeysForPrincipalPolicyRequestSchema` | `src/models/action-get-context-keys-for-principal-policy-request.ts` |

### getCredentialReport

- **Signature**: `getCredentialReport(request: Operations.GetCredentialReportRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetCredentialReportError>`
- **Wire**: `POST /?Action=GetCredentialReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetCredentialReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error410"` [410] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCredentialReportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetCredentialReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetCredentialReportRequest` | `actionGetCredentialReportRequestSchema` | `src/models/action-get-credential-report-request.ts` |

### getDelegatedAccessToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDelegatedAccessToken(request: Operations.GetDelegatedAccessTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetDelegatedAccessTokenError>`
- **Wire**: `POST /?Action=GetDelegatedAccessToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetDelegatedAccessTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDelegatedAccessTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetDelegatedAccessTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetDelegatedAccessTokenRequest` | `actionGetDelegatedAccessTokenRequestSchema` | `src/models/action-get-delegated-access-token-request.ts` |

### getFederationToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFederationToken(request: Operations.GetFederationTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetFederationTokenError>`
- **Wire**: `POST /?Action=GetFederationToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetFederationTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetFederationTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetFederationTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetFederationTokenRequest` | `actionGetFederationTokenRequestSchema` | `src/models/action-get-federation-token-request.ts` |

### getHumanReadableSummary

- **Signature**: `getHumanReadableSummary(request: Operations.GetHumanReadableSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetHumanReadableSummaryError>`
- **Wire**: `POST /?Action=GetHumanReadableSummary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetHumanReadableSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetHumanReadableSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetHumanReadableSummaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetHumanReadableSummaryRequest` | `actionGetHumanReadableSummaryRequestSchema` | `src/models/action-get-human-readable-summary-request.ts` |

### getOrganizationsAccessReport

- **Signature**: `getOrganizationsAccessReport(request: Operations.GetOrganizationsAccessReportRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetOrganizationsAccessReportError>`
- **Wire**: `POST /?Action=GetOrganizationsAccessReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetOrganizationsAccessReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOrganizationsAccessReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetOrganizationsAccessReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetOrganizationsAccessReportRequest` | `actionGetOrganizationsAccessReportRequestSchema` | `src/models/action-get-organizations-access-report-request.ts` |

### getOutboundWebIdentityFederationInfo

- **Signature**: `getOutboundWebIdentityFederationInfo(request: Operations.GetOutboundWebIdentityFederationInfoRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetOutboundWebIdentityFederationInfoError>`
- **Wire**: `POST /?Action=GetOutboundWebIdentityFederationInfo`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetOutboundWebIdentityFederationInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOutboundWebIdentityFederationInfoRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetOutboundWebIdentityFederationInfoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetOutboundWebIdentityFederationInfoRequest` | `actionGetOutboundWebIdentityFederationInfoRequestSchema` | `src/models/action-get-outbound-web-identity-federation-info-request.ts` |

### getRoleTemplateVersion

- **Signature**: `getRoleTemplateVersion(request: Operations.GetRoleTemplateVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetRoleTemplateVersionError>`
- **Wire**: `POST /?Action=GetRoleTemplateVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetRoleTemplateVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRoleTemplateVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetRoleTemplateVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetRoleTemplateVersionRequest` | `actionGetRoleTemplateVersionRequestSchema` | `src/models/action-get-role-template-version-request.ts` |

### getServiceLinkedRoleDeletionStatus

- **Signature**: `getServiceLinkedRoleDeletionStatus(request: Operations.GetServiceLinkedRoleDeletionStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetServiceLinkedRoleDeletionStatusError>`
- **Wire**: `POST /?Action=GetServiceLinkedRoleDeletionStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetServiceLinkedRoleDeletionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetServiceLinkedRoleDeletionStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetServiceLinkedRoleDeletionStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetServiceLinkedRoleDeletionStatusRequest` | `actionGetServiceLinkedRoleDeletionStatusRequestSchema` | `src/models/action-get-service-linked-role-deletion-status-request.ts` |

### getSessionToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSessionToken(request: Operations.GetSessionTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSessionTokenError>`
- **Wire**: `POST /?Action=GetSessionToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetSessionTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSessionTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSessionTokenRequest` | `actionGetSessionTokenRequestSchema` | `src/models/action-get-session-token-request.ts` |

### getSubject

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSubject(request: Operations.GetSubjectRequest, options?: RequestOptions): ApiPromise<SubjectDetailResponse, Operations.GetSubjectError>`
- **Wire**: `GET /subject/{subjectId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubjectDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetSubjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSubjectRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `subjectId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubjectDetailResponse` | `subjectDetailResponseSchema` | `src/models/subject-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getWebIdentityToken

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWebIdentityToken(request: Operations.GetWebIdentityTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetWebIdentityTokenError>`
- **Wire**: `POST /?Action=GetWebIdentityToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.GetWebIdentityTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetWebIdentityTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetWebIdentityTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetWebIdentityTokenRequest` | `actionGetWebIdentityTokenRequestSchema` | `src/models/action-get-web-identity-token-request.ts` |

### importCrl2

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `importCrl2(request?: Operations.ImportCrl2Request, options?: RequestOptions): ApiPromise<CrlDetailResponse, Operations.ImportCrl2Error>`
- **Wire**: `POST /crls`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ImportCrl2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ImportCrl2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CrlsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrlsRequest` | `crlsRequestSchema` | `src/models/crls-request.ts` |
| `CrlDetailResponse` | `crlDetailResponseSchema` | `src/models/crl-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAccountAliases

- **Signature**: `listAccountAliases(request: Operations.ListAccountAliasesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAccountAliasesError>`
- **Wire**: `POST /?Action=ListAccountAliases`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListAccountAliasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountAliasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListAccountAliasesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListAccountAliasesRequest` | `actionListAccountAliasesRequestSchema` | `src/models/action-list-account-aliases-request.ts` |

### listAttachedGroupPolicies

- **Signature**: `listAttachedGroupPolicies(request: Operations.ListAttachedGroupPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAttachedGroupPoliciesError>`
- **Wire**: `POST /?Action=ListAttachedGroupPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListAttachedGroupPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachedGroupPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListAttachedGroupPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListAttachedGroupPoliciesRequest` | `actionListAttachedGroupPoliciesRequestSchema` | `src/models/action-list-attached-group-policies-request.ts` |

### listAttachedRolePolicies

- **Signature**: `listAttachedRolePolicies(request: Operations.ListAttachedRolePoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAttachedRolePoliciesError>`
- **Wire**: `POST /?Action=ListAttachedRolePolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListAttachedRolePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachedRolePoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListAttachedRolePoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListAttachedRolePoliciesRequest` | `actionListAttachedRolePoliciesRequestSchema` | `src/models/action-list-attached-role-policies-request.ts` |

### listAttachedUserPolicies

- **Signature**: `listAttachedUserPolicies(request: Operations.ListAttachedUserPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAttachedUserPoliciesError>`
- **Wire**: `POST /?Action=ListAttachedUserPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListAttachedUserPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachedUserPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListAttachedUserPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListAttachedUserPoliciesRequest` | `actionListAttachedUserPoliciesRequestSchema` | `src/models/action-list-attached-user-policies-request.ts` |

### listCrls2

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCrls2(request?: Operations.ListCrls2Request, options?: RequestOptions): ApiPromise<ListCrlsResponse, Operations.ListCrls2Error>`
- **Wire**: `GET /crls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCrlsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListCrls2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCrls2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCrlsResponse` | `listCrlsResponseSchema` | `src/models/list-crls-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEntitiesForPolicy

- **Signature**: `listEntitiesForPolicy(request: Operations.ListEntitiesForPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEntitiesForPolicyError>`
- **Wire**: `POST /?Action=ListEntitiesForPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListEntitiesForPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEntitiesForPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListEntitiesForPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListEntitiesForPolicyRequest` | `actionListEntitiesForPolicyRequestSchema` | `src/models/action-list-entities-for-policy-request.ts` |

### listInstanceProfileTags

- **Signature**: `listInstanceProfileTags(request: Operations.ListInstanceProfileTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListInstanceProfileTagsError>`
- **Wire**: `POST /?Action=ListInstanceProfileTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListInstanceProfileTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInstanceProfileTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListInstanceProfileTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListInstanceProfileTagsRequest` | `actionListInstanceProfileTagsRequestSchema` | `src/models/action-list-instance-profile-tags-request.ts` |

### listMfaDeviceTags

- **Signature**: `listMfaDeviceTags(request: Operations.ListMfaDeviceTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListMfaDeviceTagsError>`
- **Wire**: `POST /?Action=ListMFADeviceTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListMfaDeviceTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListMfaDeviceTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListMfaDeviceTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListMfaDeviceTagsRequest` | `actionListMfaDeviceTagsRequestSchema` | `src/models/action-list-mfa-device-tags-request.ts` |

### listOpenIdConnectProviderTags

- **Signature**: `listOpenIdConnectProviderTags(request: Operations.ListOpenIdConnectProviderTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListOpenIdConnectProviderTagsError>`
- **Wire**: `POST /?Action=ListOpenIDConnectProviderTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListOpenIdConnectProviderTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListOpenIdConnectProviderTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListOpenIdConnectProviderTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListOpenIdConnectProviderTagsRequest` | `actionListOpenIdConnectProviderTagsRequestSchema` | `src/models/action-list-open-id-connect-provider-tags-request.ts` |

### listOrganizationsFeatures

- **Signature**: `listOrganizationsFeatures(request: Operations.ListOrganizationsFeaturesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListOrganizationsFeaturesError>`
- **Wire**: `POST /?Action=ListOrganizationsFeatures`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListOrganizationsFeaturesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListOrganizationsFeaturesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListOrganizationsFeaturesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListOrganizationsFeaturesRequest` | `actionListOrganizationsFeaturesRequestSchema` | `src/models/action-list-organizations-features-request.ts` |

### listPoliciesGrantingServiceAccess

- **Signature**: `listPoliciesGrantingServiceAccess(request: Operations.ListPoliciesGrantingServiceAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPoliciesGrantingServiceAccessError>`
- **Wire**: `POST /?Action=ListPoliciesGrantingServiceAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListPoliciesGrantingServiceAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPoliciesGrantingServiceAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListPoliciesGrantingServiceAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListPoliciesGrantingServiceAccessRequest` | `actionListPoliciesGrantingServiceAccessRequestSchema` | `src/models/action-list-policies-granting-service-access-request.ts` |

### listPolicyTags

- **Signature**: `listPolicyTags(request: Operations.ListPolicyTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPolicyTagsError>`
- **Wire**: `POST /?Action=ListPolicyTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListPolicyTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPolicyTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListPolicyTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListPolicyTagsRequest` | `actionListPolicyTagsRequestSchema` | `src/models/action-list-policy-tags-request.ts` |

### listProfiles

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProfiles(request?: Operations.ListProfilesRequest, options?: RequestOptions): ApiPromise<ListProfilesResponse, Operations.ListProfilesError>`
- **Wire**: `GET /profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProfilesResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListProfilesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProfilesResponse` | `listProfilesResponseSchema` | `src/models/list-profiles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listRoleTags

- **Signature**: `listRoleTags(request: Operations.ListRoleTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRoleTagsError>`
- **Wire**: `POST /?Action=ListRoleTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListRoleTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRoleTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListRoleTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListRoleTagsRequest` | `actionListRoleTagsRequestSchema` | `src/models/action-list-role-tags-request.ts` |

### listSamlProviderTags

- **Signature**: `listSamlProviderTags(request: Operations.ListSamlProviderTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListSamlProviderTagsError>`
- **Wire**: `POST /?Action=ListSAMLProviderTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListSamlProviderTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSamlProviderTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListSamlProviderTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListSamlProviderTagsRequest` | `actionListSamlProviderTagsRequestSchema` | `src/models/action-list-saml-provider-tags-request.ts` |

### listServerCertificateTags

- **Signature**: `listServerCertificateTags(request: Operations.ListServerCertificateTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListServerCertificateTagsError>`
- **Wire**: `POST /?Action=ListServerCertificateTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListServerCertificateTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListServerCertificateTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListServerCertificateTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListServerCertificateTagsRequest` | `actionListServerCertificateTagsRequestSchema` | `src/models/action-list-server-certificate-tags-request.ts` |

### listSubjects

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSubjects(request?: Operations.ListSubjectsRequest, options?: RequestOptions): ApiPromise<ListSubjectsResponse, Operations.ListSubjectsError>`
- **Wire**: `GET /subjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSubjectsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListSubjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSubjectsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSubjectsResponse` | `listSubjectsResponseSchema` | `src/models/list-subjects-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTagsForResource

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, Operations.ListTagsForResourceError>`
- **Wire**: `GET /ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTrustAnchors

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTrustAnchors(request?: Operations.ListTrustAnchorsRequest, options?: RequestOptions): ApiPromise<ListTrustAnchorsResponse, Operations.ListTrustAnchorsError>`
- **Wire**: `GET /trustanchors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTrustAnchorsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListTrustAnchorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTrustAnchorsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `pageSize` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTrustAnchorsResponse` | `listTrustAnchorsResponseSchema` | `src/models/list-trust-anchors-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listUserTags

- **Signature**: `listUserTags(request: Operations.ListUserTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListUserTagsError>`
- **Wire**: `POST /?Action=ListUserTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ListUserTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListUserTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListUserTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListUserTagsRequest` | `actionListUserTagsRequestSchema` | `src/models/action-list-user-tags-request.ts` |

### putAccountProperties

- **Signature**: `putAccountProperties(request: Operations.PutAccountPropertiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutAccountPropertiesError>`
- **Wire**: `POST /?Action=PutAccountProperties`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.PutAccountPropertiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAccountPropertiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutAccountPropertiesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutAccountPropertiesRequest` | `actionPutAccountPropertiesRequestSchema` | `src/models/action-put-account-properties-request.ts` |

### putAttributeMapping

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAttributeMapping(request: Operations.PutAttributeMappingRequest, options?: RequestOptions): ApiPromise<PutAttributeMappingResponse, Operations.PutAttributeMappingError>`
- **Wire**: `PUT /profiles/{profileId}/mappings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutAttributeMappingResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.PutAttributeMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAttributeMappingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |
| `body` | `body` | `ProfilesMappingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilesMappingsRequest` | `profilesMappingsRequestSchema` | `src/models/profiles-mappings-request.ts` |
| `PutAttributeMappingResponse` | `putAttributeMappingResponseSchema` | `src/models/put-attribute-mapping-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putNotificationSettings

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putNotificationSettings(request?: Operations.PutNotificationSettingsRequest, options?: RequestOptions): ApiPromise<PutNotificationSettingsResponse, Operations.PutNotificationSettingsError>`
- **Wire**: `PATCH /put-notifications-settings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutNotificationSettingsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.PutNotificationSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutNotificationSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutNotificationsSettingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutNotificationsSettingsRequest` | `putNotificationsSettingsRequestSchema` | `src/models/put-notifications-settings-request.ts` |
| `PutNotificationSettingsResponse` | `putNotificationSettingsResponseSchema` | `src/models/put-notification-settings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putRolePermissionsBoundary

- **Signature**: `putRolePermissionsBoundary(request: Operations.PutRolePermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutRolePermissionsBoundaryError>`
- **Wire**: `POST /?Action=PutRolePermissionsBoundary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.PutRolePermissionsBoundaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutRolePermissionsBoundaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutRolePermissionsBoundaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutRolePermissionsBoundaryRequest` | `actionPutRolePermissionsBoundaryRequestSchema` | `src/models/action-put-role-permissions-boundary-request.ts` |

### putUserPermissionsBoundary

- **Signature**: `putUserPermissionsBoundary(request: Operations.PutUserPermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutUserPermissionsBoundaryError>`
- **Wire**: `POST /?Action=PutUserPermissionsBoundary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.PutUserPermissionsBoundaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutUserPermissionsBoundaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutUserPermissionsBoundaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutUserPermissionsBoundaryRequest` | `actionPutUserPermissionsBoundaryRequestSchema` | `src/models/action-put-user-permissions-boundary-request.ts` |

### removeClientIdFromOpenIdConnectProvider

- **Signature**: `removeClientIdFromOpenIdConnectProvider(request: Operations.RemoveClientIdFromOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveClientIdFromOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=RemoveClientIDFromOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.RemoveClientIdFromOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveClientIdFromOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveClientIdFromOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveClientIdFromOpenIdConnectProviderRequest` | `actionRemoveClientIdFromOpenIdConnectProviderRequestSchema` | `src/models/action-remove-client-id-from-open-id-connect-provider-request.ts` |

### resetNotificationSettings

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `resetNotificationSettings(request?: Operations.ResetNotificationSettingsRequest, options?: RequestOptions): ApiPromise<ResetNotificationSettingsResponse, Operations.ResetNotificationSettingsError>`
- **Wire**: `PATCH /reset-notifications-settings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResetNotificationSettingsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ResetNotificationSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResetNotificationSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResetNotificationsSettingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResetNotificationsSettingsRequest` | `resetNotificationsSettingsRequestSchema` | `src/models/reset-notifications-settings-request.ts` |
| `ResetNotificationSettingsResponse` | `resetNotificationSettingsResponseSchema` | `src/models/reset-notification-settings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### resyncMfaDevice

- **Signature**: `resyncMfaDevice(request: Operations.ResyncMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ResyncMfaDeviceError>`
- **Wire**: `POST /?Action=ResyncMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.ResyncMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResyncMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResyncMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResyncMfaDeviceRequest` | `actionResyncMfaDeviceRequestSchema` | `src/models/action-resync-mfa-device-request.ts` |

### sendDelegationToken

- **Signature**: `sendDelegationToken(request: Operations.SendDelegationTokenRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SendDelegationTokenError>`
- **Wire**: `POST /?Action=SendDelegationToken`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.SendDelegationTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendDelegationTokenRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSendDelegationTokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSendDelegationTokenRequest` | `actionSendDelegationTokenRequestSchema` | `src/models/action-send-delegation-token-request.ts` |

### setDefaultPolicyVersion

- **Signature**: `setDefaultPolicyVersion(request: Operations.SetDefaultPolicyVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SetDefaultPolicyVersionError>`
- **Wire**: `POST /?Action=SetDefaultPolicyVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.SetDefaultPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetDefaultPolicyVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetDefaultPolicyVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetDefaultPolicyVersionRequest` | `actionSetDefaultPolicyVersionRequestSchema` | `src/models/action-set-default-policy-version-request.ts` |

### setSecurityTokenServicePreferences

- **Signature**: `setSecurityTokenServicePreferences(request: Operations.SetSecurityTokenServicePreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SetSecurityTokenServicePreferencesError>`
- **Wire**: `POST /?Action=SetSecurityTokenServicePreferences`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.SetSecurityTokenServicePreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetSecurityTokenServicePreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetSecurityTokenServicePreferencesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetSecurityTokenServicePreferencesRequest` | `actionSetSecurityTokenServicePreferencesRequestSchema` | `src/models/action-set-security-token-service-preferences-request.ts` |

### simulateCustomPolicy

- **Signature**: `simulateCustomPolicy(request: Operations.SimulateCustomPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SimulateCustomPolicyError>`
- **Wire**: `POST /?Action=SimulateCustomPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.SimulateCustomPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SimulateCustomPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSimulateCustomPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSimulateCustomPolicyRequest` | `actionSimulateCustomPolicyRequestSchema` | `src/models/action-simulate-custom-policy-request.ts` |

### simulatePrincipalPolicy

- **Signature**: `simulatePrincipalPolicy(request: Operations.SimulatePrincipalPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SimulatePrincipalPolicyError>`
- **Wire**: `POST /?Action=SimulatePrincipalPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.SimulatePrincipalPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SimulatePrincipalPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSimulatePrincipalPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSimulatePrincipalPolicyRequest` | `actionSimulatePrincipalPolicyRequestSchema` | `src/models/action-simulate-principal-policy-request.ts` |

### tagResource

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request?: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceError>`
- **Wire**: `POST /TagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyTagsException"` [400] `TooManyTagsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagResourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagResourceRequest` | `tagResourceRequestSchema` | `src/models/tag-resource-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyTagsException` | `tooManyTagsExceptionSchema` | `src/models/too-many-tags-exception.ts` |

### untagResource

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request?: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceError>`
- **Wire**: `POST /UntagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UntagResourceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UntagResourceRequest` | `untagResourceRequestSchema` | `src/models/untag-resource-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAssumeRolePolicy

- **Signature**: `updateAssumeRolePolicy(request: Operations.UpdateAssumeRolePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateAssumeRolePolicyError>`
- **Wire**: `POST /?Action=UpdateAssumeRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UpdateAssumeRolePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAssumeRolePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateAssumeRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateAssumeRolePolicyRequest` | `actionUpdateAssumeRolePolicyRequestSchema` | `src/models/action-update-assume-role-policy-request.ts` |

### updateOpenIdConnectProviderThumbprint

- **Signature**: `updateOpenIdConnectProviderThumbprint(request: Operations.UpdateOpenIdConnectProviderThumbprintRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateOpenIdConnectProviderThumbprintError>`
- **Wire**: `POST /?Action=UpdateOpenIDConnectProviderThumbprint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UpdateOpenIdConnectProviderThumbprintError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateOpenIdConnectProviderThumbprintRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateOpenIdConnectProviderThumbprintRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateOpenIdConnectProviderThumbprintRequest` | `actionUpdateOpenIdConnectProviderThumbprintRequestSchema` | `src/models/action-update-open-id-connect-provider-thumbprint-request.ts` |

### updateRoleDescription

- **Signature**: `updateRoleDescription(request: Operations.UpdateRoleDescriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateRoleDescriptionError>`
- **Wire**: `POST /?Action=UpdateRoleDescription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UpdateRoleDescriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRoleDescriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateRoleDescriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateRoleDescriptionRequest` | `actionUpdateRoleDescriptionRequestSchema` | `src/models/action-update-role-description-request.ts` |

### uploadSshPublicKey

- **Signature**: `uploadSshPublicKey(request: Operations.UploadSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UploadSshPublicKeyError>`
- **Wire**: `POST /?Action=UploadSSHPublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UploadSshPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UploadSshPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUploadSshPublicKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUploadSshPublicKeyRequest` | `actionUploadSshPublicKeyRequestSchema` | `src/models/action-upload-ssh-public-key-request.ts` |

### uploadServerCertificate

- **Signature**: `uploadServerCertificate(request: Operations.UploadServerCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UploadServerCertificateError>`
- **Wire**: `POST /?Action=UploadServerCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UploadServerCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UploadServerCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUploadServerCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUploadServerCertificateRequest` | `actionUploadServerCertificateRequestSchema` | `src/models/action-upload-server-certificate-request.ts` |

### uploadSigningCertificate

- **Signature**: `uploadSigningCertificate(request: Operations.UploadSigningCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UploadSigningCertificateError>`
- **Wire**: `POST /?Action=UploadSigningCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Operations.UploadSigningCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UploadSigningCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUploadSigningCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUploadSigningCertificateRequest` | `actionUploadSigningCertificateRequestSchema` | `src/models/action-upload-signing-certificate-request.ts` |

