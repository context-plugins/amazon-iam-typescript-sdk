<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccountPasswordPolicy — operations

Accessor: `client.accountPasswordPolicy` · Source: `src/resources/account-password-policy.ts` · 3 operations · Request and error types: namespace `AccountPasswordPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAccountPasswordPolicy

- **Signature**: `deleteAccountPasswordPolicy(request: AccountPasswordPolicy.DeleteAccountPasswordPolicyRequest, options?: RequestOptions): ApiPromise<undefined, AccountPasswordPolicy.DeleteAccountPasswordPolicyError>`
- **Wire**: `POST /?Action=DeleteAccountPasswordPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccountPasswordPolicy.DeleteAccountPasswordPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountPasswordPolicy.DeleteAccountPasswordPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteAccountPasswordPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteAccountPasswordPolicyRequest` | `actionDeleteAccountPasswordPolicyRequestSchema` | `src/models/action-delete-account-password-policy-request.ts` |

### getAccountPasswordPolicy

- **Signature**: `getAccountPasswordPolicy(request: AccountPasswordPolicy.GetAccountPasswordPolicyRequest, options?: RequestOptions): ApiPromise<undefined, AccountPasswordPolicy.GetAccountPasswordPolicyError>`
- **Wire**: `POST /?Action=GetAccountPasswordPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccountPasswordPolicy.GetAccountPasswordPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountPasswordPolicy.GetAccountPasswordPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetAccountPasswordPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetAccountPasswordPolicyRequest` | `actionGetAccountPasswordPolicyRequestSchema` | `src/models/action-get-account-password-policy-request.ts` |

### updateAccountPasswordPolicy

- **Signature**: `updateAccountPasswordPolicy(request: AccountPasswordPolicy.UpdateAccountPasswordPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AccountPasswordPolicy.UpdateAccountPasswordPolicyError>`
- **Wire**: `POST /?Action=UpdateAccountPasswordPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `AccountPasswordPolicy.UpdateAccountPasswordPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccountPasswordPolicy.UpdateAccountPasswordPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateAccountPasswordPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateAccountPasswordPolicyRequest` | `actionUpdateAccountPasswordPolicyRequestSchema` | `src/models/action-update-account-password-policy-request.ts` |

