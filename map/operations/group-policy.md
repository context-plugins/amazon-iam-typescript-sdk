<!-- Generated file — do not edit; regenerated with the SDK. -->

# GroupPolicy — operations

Accessor: `client.groupPolicy` · Source: `src/resources/group-policy.ts` · 6 operations · Request and error types: namespace `GroupPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachGroupPolicy

- **Signature**: `attachGroupPolicy(request: GroupPolicy.AttachGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, GroupPolicy.AttachGroupPolicyError>`
- **Wire**: `POST /?Action=AttachGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `GroupPolicy.AttachGroupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupPolicy.AttachGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachGroupPolicyRequest` | `actionAttachGroupPolicyRequestSchema` | `src/models/action-attach-group-policy-request.ts` |

### deleteGroupPolicy

- **Signature**: `deleteGroupPolicy(request: GroupPolicy.DeleteGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, GroupPolicy.DeleteGroupPolicyError>`
- **Wire**: `POST /?Action=DeleteGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `GroupPolicy.DeleteGroupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupPolicy.DeleteGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteGroupPolicyRequest` | `actionDeleteGroupPolicyRequestSchema` | `src/models/action-delete-group-policy-request.ts` |

### detachGroupPolicy

- **Signature**: `detachGroupPolicy(request: GroupPolicy.DetachGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, GroupPolicy.DetachGroupPolicyError>`
- **Wire**: `POST /?Action=DetachGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `GroupPolicy.DetachGroupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupPolicy.DetachGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachGroupPolicyRequest` | `actionDetachGroupPolicyRequestSchema` | `src/models/action-detach-group-policy-request.ts` |

### getGroupPolicy

- **Signature**: `getGroupPolicy(request: GroupPolicy.GetGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, GroupPolicy.GetGroupPolicyError>`
- **Wire**: `POST /?Action=GetGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `GroupPolicy.GetGroupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupPolicy.GetGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetGroupPolicyRequest` | `actionGetGroupPolicyRequestSchema` | `src/models/action-get-group-policy-request.ts` |

### listGroupPolicies

- **Signature**: `listGroupPolicies(request: GroupPolicy.ListGroupPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, GroupPolicy.ListGroupPoliciesError>`
- **Wire**: `POST /?Action=ListGroupPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `GroupPolicy.ListGroupPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupPolicy.ListGroupPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListGroupPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListGroupPoliciesRequest` | `actionListGroupPoliciesRequestSchema` | `src/models/action-list-group-policies-request.ts` |

### putGroupPolicy

- **Signature**: `putGroupPolicy(request: GroupPolicy.PutGroupPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, GroupPolicy.PutGroupPolicyError>`
- **Wire**: `POST /?Action=PutGroupPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `GroupPolicy.PutGroupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GroupPolicy.PutGroupPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutGroupPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutGroupPolicyRequest` | `actionPutGroupPolicyRequestSchema` | `src/models/action-put-group-policy-request.ts` |

