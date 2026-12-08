<!-- Generated file — do not edit; regenerated with the SDK. -->

# ServiceLastAccessedDetail — operations

Accessor: `client.serviceLastAccessedDetail` · Source: `src/resources/service-last-accessed-detail.ts` · 3 operations · Request and error types: namespace `ServiceLastAccessedDetail`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### generateServiceLastAccessedDetails

- **Signature**: `generateServiceLastAccessedDetails(request: ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError>`
- **Wire**: `POST /?Action=GenerateServiceLastAccessedDetails`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGenerateServiceLastAccessedDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGenerateServiceLastAccessedDetailsRequest` | `actionGenerateServiceLastAccessedDetailsRequestSchema` | `src/models/action-generate-service-last-accessed-details-request.ts` |

### getServiceLastAccessedDetails

- **Signature**: `getServiceLastAccessedDetails(request: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError>`
- **Wire**: `POST /?Action=GetServiceLastAccessedDetails`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceLastAccessedDetail.GetServiceLastAccessedDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetServiceLastAccessedDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetServiceLastAccessedDetailsRequest` | `actionGetServiceLastAccessedDetailsRequestSchema` | `src/models/action-get-service-last-accessed-details-request.ts` |

### getServiceLastAccessedDetailsWithEntities

- **Signature**: `getServiceLastAccessedDetailsWithEntities(request: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError>`
- **Wire**: `POST /?Action=GetServiceLastAccessedDetailsWithEntities`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetServiceLastAccessedDetailsWithEntitiesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetServiceLastAccessedDetailsWithEntitiesRequest` | `actionGetServiceLastAccessedDetailsWithEntitiesRequestSchema` | `src/models/action-get-service-last-accessed-details-with-entities-request.ts` |

