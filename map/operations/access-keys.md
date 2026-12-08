<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessKeys — operations

Accessor: `client.accessKeys` · Source: `src/resources/access-keys.ts` · 4 operations · Request and error types: namespace `AccessKeys`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessKey

- **Signature**: `createAccessKey(request: AccessKeys.CreateAccessKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessKeys.CreateAccessKeyError>`
- **Wire**: `POST /?Action=CreateAccessKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccessKeys.CreateAccessKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessKeys.CreateAccessKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateAccessKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateAccessKeyRequest` | `actionCreateAccessKeyRequestSchema` | `src/models/action-create-access-key-request.ts` |

### deleteAccessKey

- **Signature**: `deleteAccessKey(request: AccessKeys.DeleteAccessKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessKeys.DeleteAccessKeyError>`
- **Wire**: `POST /?Action=DeleteAccessKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccessKeys.DeleteAccessKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessKeys.DeleteAccessKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteAccessKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteAccessKeyRequest` | `actionDeleteAccessKeyRequestSchema` | `src/models/action-delete-access-key-request.ts` |

### listAccessKeys

- **Signature**: `listAccessKeys(request: AccessKeys.ListAccessKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessKeys.ListAccessKeysError>`
- **Wire**: `POST /?Action=ListAccessKeys`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccessKeys.ListAccessKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessKeys.ListAccessKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListAccessKeysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListAccessKeysRequest` | `actionListAccessKeysRequestSchema` | `src/models/action-list-access-keys-request.ts` |

### updateAccessKey

- **Signature**: `updateAccessKey(request: AccessKeys.UpdateAccessKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccessKeys.UpdateAccessKeyError>`
- **Wire**: `POST /?Action=UpdateAccessKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccessKeys.UpdateAccessKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessKeys.UpdateAccessKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateAccessKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateAccessKeyRequest` | `actionUpdateAccessKeyRequestSchema` | `src/models/action-update-access-key-request.ts` |

