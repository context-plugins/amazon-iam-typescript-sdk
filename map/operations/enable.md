<!-- Generated file — do not edit; regenerated with the SDK. -->

# Enable — operations

Accessor: `client.enable` · Source: `src/resources/enable.ts` · 3 operations · Request and error types: namespace `Enable`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### enableCrl

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `enableCrl(request: Enable.EnableCrlRequest, options?: RequestOptions): ApiPromise<CrlDetailResponse, Enable.EnableCrlError>`
- **Wire**: `POST /crl/{crlId}/enable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Enable.EnableCrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enable.EnableCrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `crlId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrlDetailResponse` | `crlDetailResponseSchema` | `src/models/crl-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### enableProfile

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `enableProfile(request: Enable.EnableProfileRequest, options?: RequestOptions): ApiPromise<ProfileDetailResponse, Enable.EnableProfileError>`
- **Wire**: `POST /profile/{profileId}/enable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfileDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Enable.EnableProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enable.EnableProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `profileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileDetailResponse` | `profileDetailResponseSchema` | `src/models/profile-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### enableTrustAnchor

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `enableTrustAnchor(request: Enable.EnableTrustAnchorRequest, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Enable.EnableTrustAnchorError>`
- **Wire**: `POST /trustanchor/{trustAnchorId}/enable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Enable.EnableTrustAnchorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enable.EnableTrustAnchorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `trustAnchorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustAnchorDetailResponse` | `trustAnchorDetailResponseSchema` | `src/models/trust-anchor-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

