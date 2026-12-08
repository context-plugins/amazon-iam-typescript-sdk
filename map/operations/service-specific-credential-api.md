<!-- Generated file — do not edit; regenerated with the SDK. -->

# ServiceSpecificCredentialApi — operations

Accessor: `client.serviceSpecificCredentialApi` · Source: `src/resources/service-specific-credential-api.ts` · 5 operations · Request and error types: namespace `ServiceSpecificCredentialApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createServiceSpecificCredential

- **Signature**: `createServiceSpecificCredential(request: ServiceSpecificCredentialApi.CreateServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceSpecificCredentialApi.CreateServiceSpecificCredentialError>`
- **Wire**: `POST /?Action=CreateServiceSpecificCredential`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceSpecificCredentialApi.CreateServiceSpecificCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceSpecificCredentialApi.CreateServiceSpecificCredentialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateServiceSpecificCredentialRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateServiceSpecificCredentialRequest` | `actionCreateServiceSpecificCredentialRequestSchema` | `src/models/action-create-service-specific-credential-request.ts` |

### deleteServiceSpecificCredential

- **Signature**: `deleteServiceSpecificCredential(request: ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialError>`
- **Wire**: `POST /?Action=DeleteServiceSpecificCredential`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteServiceSpecificCredentialRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteServiceSpecificCredentialRequest` | `actionDeleteServiceSpecificCredentialRequestSchema` | `src/models/action-delete-service-specific-credential-request.ts` |

### listServiceSpecificCredentials

- **Signature**: `listServiceSpecificCredentials(request: ServiceSpecificCredentialApi.ListServiceSpecificCredentialsRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceSpecificCredentialApi.ListServiceSpecificCredentialsError>`
- **Wire**: `POST /?Action=ListServiceSpecificCredentials`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceSpecificCredentialApi.ListServiceSpecificCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceSpecificCredentialApi.ListServiceSpecificCredentialsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListServiceSpecificCredentialsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListServiceSpecificCredentialsRequest` | `actionListServiceSpecificCredentialsRequestSchema` | `src/models/action-list-service-specific-credentials-request.ts` |

### resetServiceSpecificCredential

- **Signature**: `resetServiceSpecificCredential(request: ServiceSpecificCredentialApi.ResetServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceSpecificCredentialApi.ResetServiceSpecificCredentialError>`
- **Wire**: `POST /?Action=ResetServiceSpecificCredential`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceSpecificCredentialApi.ResetServiceSpecificCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceSpecificCredentialApi.ResetServiceSpecificCredentialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetServiceSpecificCredentialRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetServiceSpecificCredentialRequest` | `actionResetServiceSpecificCredentialRequestSchema` | `src/models/action-reset-service-specific-credential-request.ts` |

### updateServiceSpecificCredential

- **Signature**: `updateServiceSpecificCredential(request: ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise<undefined, ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialError>`
- **Wire**: `POST /?Action=UpdateServiceSpecificCredential`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateServiceSpecificCredentialRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateServiceSpecificCredentialRequest` | `actionUpdateServiceSpecificCredentialRequestSchema` | `src/models/action-update-service-specific-credential-request.ts` |

