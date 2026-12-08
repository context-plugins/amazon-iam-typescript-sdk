<!-- Generated file — do not edit; regenerated with the SDK. -->

# Crl — operations

Accessor: `client.crl` · Source: `src/resources/crl.ts` · 5 operations · Request and error types: namespace `Crl`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCrl

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCrl(request: Crl.DeleteCrlRequest, options?: RequestOptions): ApiPromise<CrlDetailResponse, Crl.DeleteCrlError>`
- **Wire**: `DELETE /crl/{crlId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Crl.DeleteCrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crl.DeleteCrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `crlId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrlDetailResponse` | `crlDetailResponseSchema` | `src/models/crl-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### getCrl

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCrl(request: Crl.GetCrlRequest, options?: RequestOptions): ApiPromise<CrlDetailResponse, Crl.GetCrlError>`
- **Wire**: `GET /crl/{crlId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Crl.GetCrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crl.GetCrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `crlId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrlDetailResponse` | `crlDetailResponseSchema` | `src/models/crl-detail-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |

### importCrl

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `importCrl(request?: Crl.ImportCrlRequest, options?: RequestOptions): ApiPromise<CrlDetailResponse, Crl.ImportCrlError>`
- **Wire**: `POST /crls`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Crl.ImportCrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crl.ImportCrlRequest` (1):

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

### listCrls

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCrls(request?: Crl.ListCrlsRequest, options?: RequestOptions): ApiPromise<ListCrlsResponse, Crl.ListCrlsError>`
- **Wire**: `GET /crls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCrlsResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Crl.ListCrlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crl.ListCrlsRequest` (2):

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

### updateCrl

- **Server**: `defaultAwsIdentityAndAccessManagementCrlApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCrl(request: Crl.UpdateCrlRequest, options?: RequestOptions): ApiPromise<CrlDetailResponse, Crl.UpdateCrlError>`
- **Wire**: `PATCH /crl/{crlId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CrlDetailResponse`
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Crl.UpdateCrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Crl.UpdateCrlRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `crlId` | `path` | `string` | yes |
| `body` | `body` | `CrlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CrlRequest` | `crlRequestSchema` | `src/models/crl-request.ts` |
| `CrlDetailResponse` | `crlDetailResponseSchema` | `src/models/crl-detail-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

