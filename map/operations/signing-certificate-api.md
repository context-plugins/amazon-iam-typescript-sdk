<!-- Generated file — do not edit; regenerated with the SDK. -->

# SigningCertificateApi — operations

Accessor: `client.signingCertificateApi` · Source: `src/resources/signing-certificate-api.ts` · 3 operations · Request and error types: namespace `SigningCertificateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSigningCertificate

- **Signature**: `deleteSigningCertificate(request: SigningCertificateApi.DeleteSigningCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, SigningCertificateApi.DeleteSigningCertificateError>`
- **Wire**: `POST /?Action=DeleteSigningCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SigningCertificateApi.DeleteSigningCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SigningCertificateApi.DeleteSigningCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSigningCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSigningCertificateRequest` | `actionDeleteSigningCertificateRequestSchema` | `src/models/action-delete-signing-certificate-request.ts` |

### listSigningCertificates

- **Signature**: `listSigningCertificates(request: SigningCertificateApi.ListSigningCertificatesRequestParams, options?: RequestOptions): ApiPromise<undefined, SigningCertificateApi.ListSigningCertificatesError>`
- **Wire**: `POST /?Action=ListSigningCertificates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SigningCertificateApi.ListSigningCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SigningCertificateApi.ListSigningCertificatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListSigningCertificatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListSigningCertificatesRequest` | `actionListSigningCertificatesRequestSchema` | `src/models/action-list-signing-certificates-request.ts` |

### updateSigningCertificate

- **Signature**: `updateSigningCertificate(request: SigningCertificateApi.UpdateSigningCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, SigningCertificateApi.UpdateSigningCertificateError>`
- **Wire**: `POST /?Action=UpdateSigningCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SigningCertificateApi.UpdateSigningCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SigningCertificateApi.UpdateSigningCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateSigningCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateSigningCertificateRequest` | `actionUpdateSigningCertificateRequestSchema` | `src/models/action-update-signing-certificate-request.ts` |

