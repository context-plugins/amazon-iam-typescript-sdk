<!-- Generated file — do not edit; regenerated with the SDK. -->

# PolicyVersionApi — operations

Accessor: `client.policyVersionApi` · Source: `src/resources/policy-version-api.ts` · 4 operations · Request and error types: namespace `PolicyVersionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPolicyVersion

- **Signature**: `createPolicyVersion(request: PolicyVersionApi.CreatePolicyVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, PolicyVersionApi.CreatePolicyVersionError>`
- **Wire**: `POST /?Action=CreatePolicyVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `PolicyVersionApi.CreatePolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyVersionApi.CreatePolicyVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreatePolicyVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreatePolicyVersionRequest` | `actionCreatePolicyVersionRequestSchema` | `src/models/action-create-policy-version-request.ts` |

### deletePolicyVersion

- **Signature**: `deletePolicyVersion(request: PolicyVersionApi.DeletePolicyVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, PolicyVersionApi.DeletePolicyVersionError>`
- **Wire**: `POST /?Action=DeletePolicyVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `PolicyVersionApi.DeletePolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyVersionApi.DeletePolicyVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeletePolicyVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeletePolicyVersionRequest` | `actionDeletePolicyVersionRequestSchema` | `src/models/action-delete-policy-version-request.ts` |

### getPolicyVersion

- **Signature**: `getPolicyVersion(request: PolicyVersionApi.GetPolicyVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, PolicyVersionApi.GetPolicyVersionError>`
- **Wire**: `POST /?Action=GetPolicyVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `PolicyVersionApi.GetPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyVersionApi.GetPolicyVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetPolicyVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetPolicyVersionRequest` | `actionGetPolicyVersionRequestSchema` | `src/models/action-get-policy-version-request.ts` |

### listPolicyVersions

- **Signature**: `listPolicyVersions(request: PolicyVersionApi.ListPolicyVersionsRequestParams, options?: RequestOptions): ApiPromise<undefined, PolicyVersionApi.ListPolicyVersionsError>`
- **Wire**: `POST /?Action=ListPolicyVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `PolicyVersionApi.ListPolicyVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PolicyVersionApi.ListPolicyVersionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListPolicyVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListPolicyVersionsRequest` | `actionListPolicyVersionsRequestSchema` | `src/models/action-list-policy-versions-request.ts` |

