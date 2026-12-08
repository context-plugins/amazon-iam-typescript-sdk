<!-- Generated file — do not edit; regenerated with the SDK. -->

# Users — operations

Accessor: `client.users` · Source: `src/resources/users.ts` · 9 operations · Request and error types: namespace `Users`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addUserToGroup2

- **Signature**: `addUserToGroup2(request: Users.AddUserToGroup2Request, options?: RequestOptions): ApiPromise<undefined, Users.AddUserToGroup2Error>`
- **Wire**: `POST /?Action=AddUserToGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.AddUserToGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.AddUserToGroup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddUserToGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddUserToGroupRequest` | `actionAddUserToGroupRequestSchema` | `src/models/action-add-user-to-group-request.ts` |

### createUser

- **Signature**: `createUser(request: Users.CreateUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.CreateUserError>`
- **Wire**: `POST /?Action=CreateUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.CreateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.CreateUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateUserRequest` | `actionCreateUserRequestSchema` | `src/models/action-create-user-request.ts` |

### deleteUser

- **Signature**: `deleteUser(request: Users.DeleteUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.DeleteUserError>`
- **Wire**: `POST /?Action=DeleteUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.DeleteUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteUserRequest` | `actionDeleteUserRequestSchema` | `src/models/action-delete-user-request.ts` |

### getUser

- **Signature**: `getUser(request: Users.GetUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.GetUserError>`
- **Wire**: `POST /?Action=GetUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.GetUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.GetUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetUserRequest` | `actionGetUserRequestSchema` | `src/models/action-get-user-request.ts` |

### listUsers

- **Signature**: `listUsers(request: Users.ListUsersRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.ListUsersError>`
- **Wire**: `POST /?Action=ListUsers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.ListUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.ListUsersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListUsersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListUsersRequest` | `actionListUsersRequestSchema` | `src/models/action-list-users-request.ts` |

### removeUserFromGroup2

- **Signature**: `removeUserFromGroup2(request: Users.RemoveUserFromGroup2Request, options?: RequestOptions): ApiPromise<undefined, Users.RemoveUserFromGroup2Error>`
- **Wire**: `POST /?Action=RemoveUserFromGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.RemoveUserFromGroup2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.RemoveUserFromGroup2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveUserFromGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveUserFromGroupRequest` | `actionRemoveUserFromGroupRequestSchema` | `src/models/action-remove-user-from-group-request.ts` |

### tagUser

- **Signature**: `tagUser(request: Users.TagUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.TagUserError>`
- **Wire**: `POST /?Action=TagUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.TagUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.TagUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagUserRequest` | `actionTagUserRequestSchema` | `src/models/action-tag-user-request.ts` |

### untagUser

- **Signature**: `untagUser(request: Users.UntagUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.UntagUserError>`
- **Wire**: `POST /?Action=UntagUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.UntagUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UntagUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagUserRequest` | `actionUntagUserRequestSchema` | `src/models/action-untag-user-request.ts` |

### updateUser

- **Signature**: `updateUser(request: Users.UpdateUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Users.UpdateUserError>`
- **Wire**: `POST /?Action=UpdateUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Users.UpdateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UpdateUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateUserRequest` | `actionUpdateUserRequestSchema` | `src/models/action-update-user-request.ts` |

