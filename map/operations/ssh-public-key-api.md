<!-- Generated file — do not edit; regenerated with the SDK. -->

# SshPublicKeyApi — operations

Accessor: `client.sshPublicKeyApi` · Source: `src/resources/ssh-public-key-api.ts` · 4 operations · Request and error types: namespace `SshPublicKeyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSshPublicKey

- **Signature**: `deleteSshPublicKey(request: SshPublicKeyApi.DeleteSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, SshPublicKeyApi.DeleteSshPublicKeyError>`
- **Wire**: `POST /?Action=DeleteSSHPublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SshPublicKeyApi.DeleteSshPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SshPublicKeyApi.DeleteSshPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSshPublicKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSshPublicKeyRequest` | `actionDeleteSshPublicKeyRequestSchema` | `src/models/action-delete-ssh-public-key-request.ts` |

### getSshPublicKey

- **Signature**: `getSshPublicKey(request: SshPublicKeyApi.GetSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, SshPublicKeyApi.GetSshPublicKeyError>`
- **Wire**: `POST /?Action=GetSSHPublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SshPublicKeyApi.GetSshPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SshPublicKeyApi.GetSshPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSshPublicKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSshPublicKeyRequest` | `actionGetSshPublicKeyRequestSchema` | `src/models/action-get-ssh-public-key-request.ts` |

### listSshPublicKeys

- **Signature**: `listSshPublicKeys(request: SshPublicKeyApi.ListSshPublicKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, SshPublicKeyApi.ListSshPublicKeysError>`
- **Wire**: `POST /?Action=ListSSHPublicKeys`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SshPublicKeyApi.ListSshPublicKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SshPublicKeyApi.ListSshPublicKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListSshPublicKeysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListSshPublicKeysRequest` | `actionListSshPublicKeysRequestSchema` | `src/models/action-list-ssh-public-keys-request.ts` |

### updateSshPublicKey

- **Signature**: `updateSshPublicKey(request: SshPublicKeyApi.UpdateSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, SshPublicKeyApi.UpdateSshPublicKeyError>`
- **Wire**: `POST /?Action=UpdateSSHPublicKey`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SshPublicKeyApi.UpdateSshPublicKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SshPublicKeyApi.UpdateSshPublicKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateSshPublicKeyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateSshPublicKeyRequest` | `actionUpdateSshPublicKeyRequestSchema` | `src/models/action-update-ssh-public-key-request.ts` |

