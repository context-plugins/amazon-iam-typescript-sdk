<!-- Generated file — do not edit; regenerated with the SDK. -->

# Trustanchor — operations

Accessor: `client.trustanchor` · Source: `src/resources/trustanchor.ts` · 5 operations · Request and error types: namespace `Trustanchor`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrustAnchor2

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createTrustAnchor2(request?: Trustanchor.CreateTrustAnchor2Request, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Trustanchor.CreateTrustAnchor2Error>`
- **Wire**: `POST /trustanchors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Trustanchor.CreateTrustAnchor2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustanchor.CreateTrustAnchor2Request` (1):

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

### deleteTrustAnchor

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteTrustAnchor(request: Trustanchor.DeleteTrustAnchorRequest, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Trustanchor.DeleteTrustAnchorError>`
- **Wire**: `DELETE /trustanchor/{trustAnchorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Trustanchor.DeleteTrustAnchorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustanchor.DeleteTrustAnchorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `trustAnchorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustAnchorDetailResponse` | `trustAnchorDetailResponseSchema` | `src/models/trust-anchor-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getTrustAnchor

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTrustAnchor(request: Trustanchor.GetTrustAnchorRequest, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Trustanchor.GetTrustAnchorError>`
- **Wire**: `GET /trustanchor/{trustAnchorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Trustanchor.GetTrustAnchorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustanchor.GetTrustAnchorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `trustAnchorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustAnchorDetailResponse` | `trustAnchorDetailResponseSchema` | `src/models/trust-anchor-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTrustAnchors2

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTrustAnchors2(request?: Trustanchor.ListTrustAnchors2Request, options?: RequestOptions): ApiPromise<ListTrustAnchorsResponse, Trustanchor.ListTrustAnchors2Error>`
- **Wire**: `GET /trustanchors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTrustAnchorsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Trustanchor.ListTrustAnchors2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustanchor.ListTrustAnchors2Request` (2):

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

### updateTrustAnchor

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateTrustAnchor(request: Trustanchor.UpdateTrustAnchorRequest, options?: RequestOptions): ApiPromise<TrustAnchorDetailResponse, Trustanchor.UpdateTrustAnchorError>`
- **Wire**: `PATCH /trustanchor/{trustAnchorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustAnchorDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Trustanchor.UpdateTrustAnchorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trustanchor.UpdateTrustAnchorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `trustAnchorId` | `path` | `string` | yes |
| `body` | `body` | `TrustanchorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustanchorRequest` | `trustanchorRequestSchema` | `src/models/trustanchor-request.ts` |
| `TrustAnchorDetailResponse` | `trustAnchorDetailResponseSchema` | `src/models/trust-anchor-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

