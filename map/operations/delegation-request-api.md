<!-- Generated file — do not edit; regenerated with the SDK. -->

# DelegationRequestApi — operations

Accessor: `client.delegationRequestApi` · Source: `src/resources/delegation-request-api.ts` · 7 operations · Request and error types: namespace `DelegationRequestApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptDelegationRequest

- **Signature**: `acceptDelegationRequest(request: DelegationRequestApi.AcceptDelegationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.AcceptDelegationRequestError>`
- **Wire**: `POST /?Action=AcceptDelegationRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.AcceptDelegationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.AcceptDelegationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAcceptDelegationRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAcceptDelegationRequestRequest` | `actionAcceptDelegationRequestRequestSchema` | `src/models/action-accept-delegation-request-request.ts` |

### associateDelegationRequest

- **Signature**: `associateDelegationRequest(request: DelegationRequestApi.AssociateDelegationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.AssociateDelegationRequestError>`
- **Wire**: `POST /?Action=AssociateDelegationRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.AssociateDelegationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.AssociateDelegationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssociateDelegationRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssociateDelegationRequestRequest` | `actionAssociateDelegationRequestRequestSchema` | `src/models/action-associate-delegation-request-request.ts` |

### createDelegationRequest

- **Signature**: `createDelegationRequest(request: DelegationRequestApi.CreateDelegationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.CreateDelegationRequestError>`
- **Wire**: `POST /?Action=CreateDelegationRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.CreateDelegationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.CreateDelegationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDelegationRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDelegationRequestRequest` | `actionCreateDelegationRequestRequestSchema` | `src/models/action-create-delegation-request-request.ts` |

### getDelegationRequest

- **Signature**: `getDelegationRequest(request: DelegationRequestApi.GetDelegationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.GetDelegationRequestError>`
- **Wire**: `POST /?Action=GetDelegationRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.GetDelegationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.GetDelegationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetDelegationRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetDelegationRequestRequest` | `actionGetDelegationRequestRequestSchema` | `src/models/action-get-delegation-request-request.ts` |

### listDelegationRequests

- **Signature**: `listDelegationRequests(request: DelegationRequestApi.ListDelegationRequestsRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.ListDelegationRequestsError>`
- **Wire**: `POST /?Action=ListDelegationRequests`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.ListDelegationRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.ListDelegationRequestsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListDelegationRequestsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListDelegationRequestsRequest` | `actionListDelegationRequestsRequestSchema` | `src/models/action-list-delegation-requests-request.ts` |

### rejectDelegationRequest

- **Signature**: `rejectDelegationRequest(request: DelegationRequestApi.RejectDelegationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.RejectDelegationRequestError>`
- **Wire**: `POST /?Action=RejectDelegationRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.RejectDelegationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.RejectDelegationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRejectDelegationRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRejectDelegationRequestRequest` | `actionRejectDelegationRequestRequestSchema` | `src/models/action-reject-delegation-request-request.ts` |

### updateDelegationRequest

- **Signature**: `updateDelegationRequest(request: DelegationRequestApi.UpdateDelegationRequestRequestParams, options?: RequestOptions): ApiPromise<undefined, DelegationRequestApi.UpdateDelegationRequestError>`
- **Wire**: `POST /?Action=UpdateDelegationRequest`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `DelegationRequestApi.UpdateDelegationRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DelegationRequestApi.UpdateDelegationRequestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateDelegationRequestRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateDelegationRequestRequest` | `actionUpdateDelegationRequestRequestSchema` | `src/models/action-update-delegation-request-request.ts` |

