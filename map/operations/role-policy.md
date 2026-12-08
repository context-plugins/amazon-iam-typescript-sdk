<!-- Generated file — do not edit; regenerated with the SDK. -->

# RolePolicy — operations

Accessor: `client.rolePolicy` · Source: `src/resources/role-policy.ts` · 6 operations · Request and error types: namespace `RolePolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachRolePolicy2

- **Signature**: `attachRolePolicy2(request: RolePolicy.AttachRolePolicy2Request, options?: RequestOptions): ApiPromise<undefined, RolePolicy.AttachRolePolicy2Error>`
- **Wire**: `POST /?Action=AttachRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `RolePolicy.AttachRolePolicy2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RolePolicy.AttachRolePolicy2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachRolePolicyRequest` | `actionAttachRolePolicyRequestSchema` | `src/models/action-attach-role-policy-request.ts` |

### deleteRolePolicy

- **Signature**: `deleteRolePolicy(request: RolePolicy.DeleteRolePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RolePolicy.DeleteRolePolicyError>`
- **Wire**: `POST /?Action=DeleteRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `RolePolicy.DeleteRolePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RolePolicy.DeleteRolePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRolePolicyRequest` | `actionDeleteRolePolicyRequestSchema` | `src/models/action-delete-role-policy-request.ts` |

### detachRolePolicy2

- **Signature**: `detachRolePolicy2(request: RolePolicy.DetachRolePolicy2Request, options?: RequestOptions): ApiPromise<undefined, RolePolicy.DetachRolePolicy2Error>`
- **Wire**: `POST /?Action=DetachRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `RolePolicy.DetachRolePolicy2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RolePolicy.DetachRolePolicy2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachRolePolicyRequest` | `actionDetachRolePolicyRequestSchema` | `src/models/action-detach-role-policy-request.ts` |

### getRolePolicy

- **Signature**: `getRolePolicy(request: RolePolicy.GetRolePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RolePolicy.GetRolePolicyError>`
- **Wire**: `POST /?Action=GetRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `RolePolicy.GetRolePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RolePolicy.GetRolePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetRolePolicyRequest` | `actionGetRolePolicyRequestSchema` | `src/models/action-get-role-policy-request.ts` |

### listRolePolicies

- **Signature**: `listRolePolicies(request: RolePolicy.ListRolePoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, RolePolicy.ListRolePoliciesError>`
- **Wire**: `POST /?Action=ListRolePolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `RolePolicy.ListRolePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RolePolicy.ListRolePoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListRolePoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListRolePoliciesRequest` | `actionListRolePoliciesRequestSchema` | `src/models/action-list-role-policies-request.ts` |

### putRolePolicy

- **Signature**: `putRolePolicy(request: RolePolicy.PutRolePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, RolePolicy.PutRolePolicyError>`
- **Wire**: `POST /?Action=PutRolePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `RolePolicy.PutRolePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RolePolicy.PutRolePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutRolePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutRolePolicyRequest` | `actionPutRolePolicyRequestSchema` | `src/models/action-put-role-policy-request.ts` |

