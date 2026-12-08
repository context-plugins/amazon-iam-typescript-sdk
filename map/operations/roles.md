<!-- Generated file — do not edit; regenerated with the SDK. -->

# Roles — operations

Accessor: `client.roles` · Source: `src/resources/roles.ts` · 10 operations · Request and error types: namespace `Roles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addRoleToInstanceProfile

- **Signature**: `addRoleToInstanceProfile(request: Roles.AddRoleToInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.AddRoleToInstanceProfileError>`
- **Wire**: `POST /?Action=AddRoleToInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.AddRoleToInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.AddRoleToInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddRoleToInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddRoleToInstanceProfileRequest` | `actionAddRoleToInstanceProfileRequestSchema` | `src/models/action-add-role-to-instance-profile-request.ts` |

### assumeRole2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `assumeRole2(request: Roles.AssumeRole2Request, options?: RequestOptions): ApiPromise<undefined, Roles.AssumeRole2Error>`
- **Wire**: `POST /?Action=AssumeRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.AssumeRole2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.AssumeRole2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAssumeRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAssumeRoleRequest` | `actionAssumeRoleRequestSchema` | `src/models/action-assume-role-request.ts` |

### createRole

- **Signature**: `createRole(request: Roles.CreateRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.CreateRoleError>`
- **Wire**: `POST /?Action=CreateRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.CreateRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.CreateRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRoleRequest` | `actionCreateRoleRequestSchema` | `src/models/action-create-role-request.ts` |

### deleteRole

- **Signature**: `deleteRole(request: Roles.DeleteRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.DeleteRoleError>`
- **Wire**: `POST /?Action=DeleteRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.DeleteRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.DeleteRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRoleRequest` | `actionDeleteRoleRequestSchema` | `src/models/action-delete-role-request.ts` |

### getRole

- **Signature**: `getRole(request: Roles.GetRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.GetRoleError>`
- **Wire**: `POST /?Action=GetRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.GetRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.GetRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetRoleRequest` | `actionGetRoleRequestSchema` | `src/models/action-get-role-request.ts` |

### listRoles

- **Signature**: `listRoles(request: Roles.ListRolesRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.ListRolesError>`
- **Wire**: `POST /?Action=ListRoles`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.ListRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.ListRolesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListRolesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListRolesRequest` | `actionListRolesRequestSchema` | `src/models/action-list-roles-request.ts` |

### removeRoleFromInstanceProfile

- **Signature**: `removeRoleFromInstanceProfile(request: Roles.RemoveRoleFromInstanceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.RemoveRoleFromInstanceProfileError>`
- **Wire**: `POST /?Action=RemoveRoleFromInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.RemoveRoleFromInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.RemoveRoleFromInstanceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveRoleFromInstanceProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveRoleFromInstanceProfileRequest` | `actionRemoveRoleFromInstanceProfileRequestSchema` | `src/models/action-remove-role-from-instance-profile-request.ts` |

### tagRole

- **Signature**: `tagRole(request: Roles.TagRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.TagRoleError>`
- **Wire**: `POST /?Action=TagRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.TagRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.TagRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagRoleRequest` | `actionTagRoleRequestSchema` | `src/models/action-tag-role-request.ts` |

### untagRole

- **Signature**: `untagRole(request: Roles.UntagRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.UntagRoleError>`
- **Wire**: `POST /?Action=UntagRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.UntagRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.UntagRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagRoleRequest` | `actionUntagRoleRequestSchema` | `src/models/action-untag-role-request.ts` |

### updateRole

- **Signature**: `updateRole(request: Roles.UpdateRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Roles.UpdateRoleError>`
- **Wire**: `POST /?Action=UpdateRole`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Roles.UpdateRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.UpdateRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateRoleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateRoleRequest` | `actionUpdateRoleRequestSchema` | `src/models/action-update-role-request.ts` |

