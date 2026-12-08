<!-- Generated file — do not edit; regenerated with the SDK. -->

# UserPolicy — operations

Accessor: `client.userPolicy` · Source: `src/resources/user-policy.ts` · 6 operations · Request and error types: namespace `UserPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachUserPolicy2

- **Signature**: `attachUserPolicy2(request: UserPolicy.AttachUserPolicy2Request, options?: RequestOptions): ApiPromise<undefined, UserPolicy.AttachUserPolicy2Error>`
- **Wire**: `POST /?Action=AttachUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `UserPolicy.AttachUserPolicy2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPolicy.AttachUserPolicy2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachUserPolicyRequest` | `actionAttachUserPolicyRequestSchema` | `src/models/action-attach-user-policy-request.ts` |

### deleteUserPolicy

- **Signature**: `deleteUserPolicy(request: UserPolicy.DeleteUserPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPolicy.DeleteUserPolicyError>`
- **Wire**: `POST /?Action=DeleteUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `UserPolicy.DeleteUserPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPolicy.DeleteUserPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteUserPolicyRequest` | `actionDeleteUserPolicyRequestSchema` | `src/models/action-delete-user-policy-request.ts` |

### detachUserPolicy2

- **Signature**: `detachUserPolicy2(request: UserPolicy.DetachUserPolicy2Request, options?: RequestOptions): ApiPromise<undefined, UserPolicy.DetachUserPolicy2Error>`
- **Wire**: `POST /?Action=DetachUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `UserPolicy.DetachUserPolicy2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPolicy.DetachUserPolicy2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachUserPolicyRequest` | `actionDetachUserPolicyRequestSchema` | `src/models/action-detach-user-policy-request.ts` |

### getUserPolicy

- **Signature**: `getUserPolicy(request: UserPolicy.GetUserPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPolicy.GetUserPolicyError>`
- **Wire**: `POST /?Action=GetUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `UserPolicy.GetUserPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPolicy.GetUserPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetUserPolicyRequest` | `actionGetUserPolicyRequestSchema` | `src/models/action-get-user-policy-request.ts` |

### listUserPolicies

- **Signature**: `listUserPolicies(request: UserPolicy.ListUserPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPolicy.ListUserPoliciesError>`
- **Wire**: `POST /?Action=ListUserPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `UserPolicy.ListUserPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPolicy.ListUserPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListUserPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListUserPoliciesRequest` | `actionListUserPoliciesRequestSchema` | `src/models/action-list-user-policies-request.ts` |

### putUserPolicy

- **Signature**: `putUserPolicy(request: UserPolicy.PutUserPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, UserPolicy.PutUserPolicyError>`
- **Wire**: `POST /?Action=PutUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `UserPolicy.PutUserPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UserPolicy.PutUserPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutUserPolicyRequest` | `actionPutUserPolicyRequestSchema` | `src/models/action-put-user-policy-request.ts` |

