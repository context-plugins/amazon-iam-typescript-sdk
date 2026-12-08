<!-- Generated file — do not edit; regenerated with the SDK. -->

# Profile — operations

Accessor: `client.profile` · Source: `src/resources/profile.ts` · 5 operations · Request and error types: namespace `Profile`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProfile2

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createProfile2(request?: Profile.CreateProfile2Request, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Profile.CreateProfile2Error>`
- **Wire**: `POST /profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Profile.CreateProfile2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profile.CreateProfile2Request` (1):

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

### deleteProfile

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProfile(request: Profile.DeleteProfileRequest, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Profile.DeleteProfileError>`
- **Wire**: `DELETE /profile/{profileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Profile.DeleteProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profile.DeleteProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDetailResponse` | `profileDetailResponseSchema` | `src/models/profile-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getProfile

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProfile(request: Profile.GetProfileRequest, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Profile.GetProfileError>`
- **Wire**: `GET /profile/{profileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Profile.GetProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profile.GetProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDetailResponse` | `profileDetailResponseSchema` | `src/models/profile-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### listProfiles2

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProfiles2(request?: Profile.ListProfiles2Request, options?: RequestOptions): ApiPromise<ListProfilesResponse, Profile.ListProfiles2Error>`
- **Wire**: `GET /profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProfilesResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Profile.ListProfiles2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profile.ListProfiles2Request` (2):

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

### updateProfile

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateProfile(request: Profile.UpdateProfileRequest, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Profile.UpdateProfileError>`
- **Wire**: `PATCH /profile/{profileId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Profile.UpdateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profile.UpdateProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |
| `body` | `body` | `ProfileRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileRequest` | `profileRequestSchema` | `src/models/profile-request.ts` |
| `ProfileDetailResponse` | `profileDetailResponseSchema` | `src/models/profile-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

