<!-- Generated file — do not edit; regenerated with the SDK. -->

# ServerCertificateApi — operations

Accessor: `client.serverCertificateApi` · Source: `src/resources/server-certificate-api.ts` · 6 operations · Request and error types: namespace `ServerCertificateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteServerCertificate

- **Signature**: `deleteServerCertificate(request: ServerCertificateApi.DeleteServerCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, ServerCertificateApi.DeleteServerCertificateError>`
- **Wire**: `POST /?Action=DeleteServerCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServerCertificateApi.DeleteServerCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerCertificateApi.DeleteServerCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteServerCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteServerCertificateRequest` | `actionDeleteServerCertificateRequestSchema` | `src/models/action-delete-server-certificate-request.ts` |

### getServerCertificate

- **Signature**: `getServerCertificate(request: ServerCertificateApi.GetServerCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, ServerCertificateApi.GetServerCertificateError>`
- **Wire**: `POST /?Action=GetServerCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServerCertificateApi.GetServerCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerCertificateApi.GetServerCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetServerCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetServerCertificateRequest` | `actionGetServerCertificateRequestSchema` | `src/models/action-get-server-certificate-request.ts` |

### listServerCertificates

- **Signature**: `listServerCertificates(request: ServerCertificateApi.ListServerCertificatesRequestParams, options?: RequestOptions): ApiPromise<undefined, ServerCertificateApi.ListServerCertificatesError>`
- **Wire**: `POST /?Action=ListServerCertificates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServerCertificateApi.ListServerCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerCertificateApi.ListServerCertificatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListServerCertificatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListServerCertificatesRequest` | `actionListServerCertificatesRequestSchema` | `src/models/action-list-server-certificates-request.ts` |

### tagServerCertificate

- **Signature**: `tagServerCertificate(request: ServerCertificateApi.TagServerCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, ServerCertificateApi.TagServerCertificateError>`
- **Wire**: `POST /?Action=TagServerCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServerCertificateApi.TagServerCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerCertificateApi.TagServerCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagServerCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagServerCertificateRequest` | `actionTagServerCertificateRequestSchema` | `src/models/action-tag-server-certificate-request.ts` |

### untagServerCertificate

- **Signature**: `untagServerCertificate(request: ServerCertificateApi.UntagServerCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, ServerCertificateApi.UntagServerCertificateError>`
- **Wire**: `POST /?Action=UntagServerCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServerCertificateApi.UntagServerCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerCertificateApi.UntagServerCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagServerCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagServerCertificateRequest` | `actionUntagServerCertificateRequestSchema` | `src/models/action-untag-server-certificate-request.ts` |

### updateServerCertificate

- **Signature**: `updateServerCertificate(request: ServerCertificateApi.UpdateServerCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, ServerCertificateApi.UpdateServerCertificateError>`
- **Wire**: `POST /?Action=UpdateServerCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `ServerCertificateApi.UpdateServerCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ServerCertificateApi.UpdateServerCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateServerCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateServerCertificateRequest` | `actionUpdateServerCertificateRequestSchema` | `src/models/action-update-server-certificate-request.ts` |

