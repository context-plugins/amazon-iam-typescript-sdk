<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceProfileApi — operations

Accessor: `client.instanceProfileApi` · Source: `src/resources/instance-profile-api.ts` · 7 operations · Request and error types: namespace `InstanceProfileApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInstanceProfile

- **Signature**: `createInstanceProfile(request: InstanceProfileApi.CreateInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.CreateInstanceProfileError>`
- **Wire**: `POST /?Action=CreateInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.CreateInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.CreateInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateInstanceProfileRequest` | `actionCreateInstanceProfileRequestSchema` | `src/models/action-create-instance-profile-request.ts` |

### deleteInstanceProfile

- **Signature**: `deleteInstanceProfile(request: InstanceProfileApi.DeleteInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.DeleteInstanceProfileError>`
- **Wire**: `POST /?Action=DeleteInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.DeleteInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.DeleteInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteInstanceProfileRequest` | `actionDeleteInstanceProfileRequestSchema` | `src/models/action-delete-instance-profile-request.ts` |

### getInstanceProfile

- **Signature**: `getInstanceProfile(request: InstanceProfileApi.GetInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.GetInstanceProfileError>`
- **Wire**: `POST /?Action=GetInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.GetInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.GetInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetInstanceProfileRequest` | `actionGetInstanceProfileRequestSchema` | `src/models/action-get-instance-profile-request.ts` |

### listInstanceProfiles

- **Signature**: `listInstanceProfiles(request: InstanceProfileApi.ListInstanceProfilesRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.ListInstanceProfilesError>`
- **Wire**: `POST /?Action=ListInstanceProfiles`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.ListInstanceProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.ListInstanceProfilesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListInstanceProfilesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListInstanceProfilesRequest` | `actionListInstanceProfilesRequestSchema` | `src/models/action-list-instance-profiles-request.ts` |

### listInstanceProfilesForRole

- **Signature**: `listInstanceProfilesForRole(request: InstanceProfileApi.ListInstanceProfilesForRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.ListInstanceProfilesForRoleError>`
- **Wire**: `POST /?Action=ListInstanceProfilesForRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.ListInstanceProfilesForRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.ListInstanceProfilesForRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListInstanceProfilesForRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListInstanceProfilesForRoleRequest` | `actionListInstanceProfilesForRoleRequestSchema` | `src/models/action-list-instance-profiles-for-role-request.ts` |

### tagInstanceProfile

- **Signature**: `tagInstanceProfile(request: InstanceProfileApi.TagInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.TagInstanceProfileError>`
- **Wire**: `POST /?Action=TagInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.TagInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.TagInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagInstanceProfileRequest` | `actionTagInstanceProfileRequestSchema` | `src/models/action-tag-instance-profile-request.ts` |

### untagInstanceProfile

- **Signature**: `untagInstanceProfile(request: InstanceProfileApi.UntagInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.UntagInstanceProfileError>`
- **Wire**: `POST /?Action=UntagInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `InstanceProfileApi.UntagInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.UntagInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagInstanceProfileRequest` | `actionUntagInstanceProfileRequestSchema` | `src/models/action-untag-instance-profile-request.ts` |

