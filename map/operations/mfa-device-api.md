<!-- Generated file — do not edit; regenerated with the SDK. -->

# MfaDeviceApi — operations

Accessor: `client.mfaDeviceApi` · Source: `src/resources/mfa-device-api.ts` · 5 operations · Request and error types: namespace `MfaDeviceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### enableMfaDevice

- **Signature**: `enableMfaDevice(request: MfaDeviceApi.EnableMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, MfaDeviceApi.EnableMfaDeviceError>`
- **Wire**: `POST /?Action=EnableMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `MfaDeviceApi.EnableMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MfaDeviceApi.EnableMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableMfaDeviceRequest` | `actionEnableMfaDeviceRequestSchema` | `src/models/action-enable-mfa-device-request.ts` |

### getMfaDevice

- **Signature**: `getMfaDevice(request: MfaDeviceApi.GetMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, MfaDeviceApi.GetMfaDeviceError>`
- **Wire**: `POST /?Action=GetMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `MfaDeviceApi.GetMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MfaDeviceApi.GetMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetMfaDeviceRequest` | `actionGetMfaDeviceRequestSchema` | `src/models/action-get-mfa-device-request.ts` |

### listMfaDevices

- **Signature**: `listMfaDevices(request: MfaDeviceApi.ListMfaDevicesRequestParams, options?: RequestOptions): ApiPromise<undefined, MfaDeviceApi.ListMfaDevicesError>`
- **Wire**: `POST /?Action=ListMFADevices`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `MfaDeviceApi.ListMfaDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MfaDeviceApi.ListMfaDevicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListMfaDevicesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListMfaDevicesRequest` | `actionListMfaDevicesRequestSchema` | `src/models/action-list-mfa-devices-request.ts` |

### tagMfaDevice

- **Signature**: `tagMfaDevice(request: MfaDeviceApi.TagMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, MfaDeviceApi.TagMfaDeviceError>`
- **Wire**: `POST /?Action=TagMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `MfaDeviceApi.TagMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MfaDeviceApi.TagMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagMfaDeviceRequest` | `actionTagMfaDeviceRequestSchema` | `src/models/action-tag-mfa-device-request.ts` |

### untagMfaDevice

- **Signature**: `untagMfaDevice(request: MfaDeviceApi.UntagMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, MfaDeviceApi.UntagMfaDeviceError>`
- **Wire**: `POST /?Action=UntagMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `MfaDeviceApi.UntagMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MfaDeviceApi.UntagMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagMfaDeviceRequest` | `actionUntagMfaDeviceRequestSchema` | `src/models/action-untag-mfa-device-request.ts` |

