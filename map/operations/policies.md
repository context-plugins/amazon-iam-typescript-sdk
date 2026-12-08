<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policies — operations

Accessor: `client.policies` · Source: `src/resources/policies.ts` · 10 operations · Request and error types: namespace `Policies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachRolePolicy

- **Signature**: `attachRolePolicy(request: Policies.AttachRolePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.AttachRolePolicyError>`
- **Wire**: `POST /?Action=AttachRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.AttachRolePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.AttachRolePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachRolePolicyRequest` | `actionAttachRolePolicyRequestSchema` | `src/models/action-attach-role-policy-request.ts` |

### attachUserPolicy

- **Signature**: `attachUserPolicy(request: Policies.AttachUserPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.AttachUserPolicyError>`
- **Wire**: `POST /?Action=AttachUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.AttachUserPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.AttachUserPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachUserPolicyRequest` | `actionAttachUserPolicyRequestSchema` | `src/models/action-attach-user-policy-request.ts` |

### createPolicy

- **Signature**: `createPolicy(request: Policies.CreatePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.CreatePolicyError>`
- **Wire**: `POST /?Action=CreatePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.CreatePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.CreatePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreatePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreatePolicyRequest` | `actionCreatePolicyRequestSchema` | `src/models/action-create-policy-request.ts` |

### deletePolicy

- **Signature**: `deletePolicy(request: Policies.DeletePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.DeletePolicyError>`
- **Wire**: `POST /?Action=DeletePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.DeletePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.DeletePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeletePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeletePolicyRequest` | `actionDeletePolicyRequestSchema` | `src/models/action-delete-policy-request.ts` |

### detachRolePolicy

- **Signature**: `detachRolePolicy(request: Policies.DetachRolePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.DetachRolePolicyError>`
- **Wire**: `POST /?Action=DetachRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.DetachRolePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.DetachRolePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachRolePolicyRequest` | `actionDetachRolePolicyRequestSchema` | `src/models/action-detach-role-policy-request.ts` |

### detachUserPolicy

- **Signature**: `detachUserPolicy(request: Policies.DetachUserPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.DetachUserPolicyError>`
- **Wire**: `POST /?Action=DetachUserPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.DetachUserPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.DetachUserPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachUserPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachUserPolicyRequest` | `actionDetachUserPolicyRequestSchema` | `src/models/action-detach-user-policy-request.ts` |

### getPolicy

- **Signature**: `getPolicy(request: Policies.GetPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.GetPolicyError>`
- **Wire**: `POST /?Action=GetPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.GetPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.GetPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetPolicyRequest` | `actionGetPolicyRequestSchema` | `src/models/action-get-policy-request.ts` |

### listPolicies

- **Signature**: `listPolicies(request: Policies.ListPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.ListPoliciesError>`
- **Wire**: `POST /?Action=ListPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.ListPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.ListPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListPoliciesRequest` | `actionListPoliciesRequestSchema` | `src/models/action-list-policies-request.ts` |

### tagPolicy

- **Signature**: `tagPolicy(request: Policies.TagPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.TagPolicyError>`
- **Wire**: `POST /?Action=TagPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.TagPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.TagPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagPolicyRequest` | `actionTagPolicyRequestSchema` | `src/models/action-tag-policy-request.ts` |

### untagPolicy

- **Signature**: `untagPolicy(request: Policies.UntagPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Policies.UntagPolicyError>`
- **Wire**: `POST /?Action=UntagPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Policies.UntagPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policies.UntagPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagPolicyRequest` | `actionUntagPolicyRequestSchema` | `src/models/action-untag-policy-request.ts` |

