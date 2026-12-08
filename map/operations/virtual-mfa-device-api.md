<!-- Generated file — do not edit; regenerated with the SDK. -->

# VirtualMfaDeviceApi — operations

Accessor: `client.virtualMfaDeviceApi` · Source: `src/resources/virtual-mfa-device-api.ts` · 3 operations · Request and error types: namespace `VirtualMfaDeviceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVirtualMfaDevice

- **Signature**: `createVirtualMfaDevice(request: VirtualMfaDeviceApi.CreateVirtualMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, VirtualMfaDeviceApi.CreateVirtualMfaDeviceError>`
- **Wire**: `POST /?Action=CreateVirtualMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `VirtualMfaDeviceApi.CreateVirtualMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualMfaDeviceApi.CreateVirtualMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateVirtualMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateVirtualMfaDeviceRequest` | `actionCreateVirtualMfaDeviceRequestSchema` | `src/models/action-create-virtual-mfa-device-request.ts` |

### deleteVirtualMfaDevice

- **Signature**: `deleteVirtualMfaDevice(request: VirtualMfaDeviceApi.DeleteVirtualMfaDeviceRequestParams, options?: RequestOptions): ApiPromise<undefined, VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError>`
- **Wire**: `POST /?Action=DeleteVirtualMFADevice`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualMfaDeviceApi.DeleteVirtualMfaDeviceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteVirtualMfaDeviceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteVirtualMfaDeviceRequest` | `actionDeleteVirtualMfaDeviceRequestSchema` | `src/models/action-delete-virtual-mfa-device-request.ts` |

### listVirtualMfaDevices

- **Signature**: `listVirtualMfaDevices(request: VirtualMfaDeviceApi.ListVirtualMfaDevicesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListVirtualMFADevices`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `VirtualMfaDeviceApi.ListVirtualMfaDevicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListVirtualMfaDevicesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListVirtualMfaDevicesRequest` | `actionListVirtualMfaDevicesRequestSchema` | `src/models/action-list-virtual-mfa-devices-request.ts` |

