<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groups — operations

Accessor: `client.groups` · Source: `src/resources/groups.ts` · 8 operations · Request and error types: namespace `Groups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addUserToGroup

- **Signature**: `addUserToGroup(request: Groups.AddUserToGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.AddUserToGroupError>`
- **Wire**: `POST /?Action=AddUserToGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.AddUserToGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.AddUserToGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddUserToGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddUserToGroupRequest` | `actionAddUserToGroupRequestSchema` | `src/models/action-add-user-to-group-request.ts` |

### createGroup

- **Signature**: `createGroup(request: Groups.CreateGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.CreateGroupError>`
- **Wire**: `POST /?Action=CreateGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.CreateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.CreateGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateGroupRequest` | `actionCreateGroupRequestSchema` | `src/models/action-create-group-request.ts` |

### deleteGroup

- **Signature**: `deleteGroup(request: Groups.DeleteGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.DeleteGroupError>`
- **Wire**: `POST /?Action=DeleteGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.DeleteGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.DeleteGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteGroupRequest` | `actionDeleteGroupRequestSchema` | `src/models/action-delete-group-request.ts` |

### getGroup

- **Signature**: `getGroup(request: Groups.GetGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.GetGroupError>`
- **Wire**: `POST /?Action=GetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.GetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GetGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetGroupRequest` | `actionGetGroupRequestSchema` | `src/models/action-get-group-request.ts` |

### listGroups

- **Signature**: `listGroups(request: Groups.ListGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.ListGroupsError>`
- **Wire**: `POST /?Action=ListGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.ListGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.ListGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListGroupsRequest` | `actionListGroupsRequestSchema` | `src/models/action-list-groups-request.ts` |

### listGroupsForUser

- **Signature**: `listGroupsForUser(request: Groups.ListGroupsForUserRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.ListGroupsForUserError>`
- **Wire**: `POST /?Action=ListGroupsForUser`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.ListGroupsForUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.ListGroupsForUserRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListGroupsForUserRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListGroupsForUserRequest` | `actionListGroupsForUserRequestSchema` | `src/models/action-list-groups-for-user-request.ts` |

### removeUserFromGroup

- **Signature**: `removeUserFromGroup(request: Groups.RemoveUserFromGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.RemoveUserFromGroupError>`
- **Wire**: `POST /?Action=RemoveUserFromGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.RemoveUserFromGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.RemoveUserFromGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveUserFromGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveUserFromGroupRequest` | `actionRemoveUserFromGroupRequestSchema` | `src/models/action-remove-user-from-group-request.ts` |

### updateGroup

- **Signature**: `updateGroup(request: Groups.UpdateGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Groups.UpdateGroupError>`
- **Wire**: `POST /?Action=UpdateGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `Groups.UpdateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.UpdateGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateGroupRequest` | `actionUpdateGroupRequestSchema` | `src/models/action-update-group-request.ts` |

