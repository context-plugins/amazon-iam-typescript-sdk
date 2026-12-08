<!-- Generated file — do not edit; regenerated with the SDK. -->

# Disable — operations

Accessor: `client.disable` · Source: `src/resources/disable.ts` · 3 operations · Request and error types: namespace `Disable`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableCrl

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disableCrl(request: Disable.DisableCrlRequest, options?: RequestOptions): ApiPromise<CrlDetailResponse, Disable.DisableCrlError>`
- **Wire**: `POST /crl/{crlId}/disable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Disable.DisableCrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Disable.DisableCrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `crlId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrlDetailResponse` | `crlDetailResponseSchema` | `src/models/crl-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### disableProfile

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disableProfile(request: Disable.DisableProfileRequest, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Disable.DisableProfileError>`
- **Wire**: `POST /profile/{profileId}/disable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Disable.DisableProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Disable.DisableProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDetailResponse` | `profileDetailResponseSchema` | `src/models/profile-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### disableTrustAnchor

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disableTrustAnchor(request: Disable.DisableTrustAnchorRequest, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Disable.DisableTrustAnchorError>`
- **Wire**: `POST /trustanchor/{trustAnchorId}/disable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Disable.DisableTrustAnchorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Disable.DisableTrustAnchorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `trustAnchorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustAnchorDetailResponse` | `trustAnchorDetailResponseSchema` | `src/models/trust-anchor-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

