<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoginProfileApi — operations

Accessor: `client.loginProfileApi` · Source: `src/resources/login-profile-api.ts` · 4 operations · Request and error types: namespace `LoginProfileApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLoginProfile

- **Signature**: `createLoginProfile(request: LoginProfileApi.CreateLoginProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, LoginProfileApi.CreateLoginProfileError>`
- **Wire**: `POST /?Action=CreateLoginProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `LoginProfileApi.CreateLoginProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoginProfileApi.CreateLoginProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLoginProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLoginProfileRequest` | `actionCreateLoginProfileRequestSchema` | `src/models/action-create-login-profile-request.ts` |

### deleteLoginProfile

- **Signature**: `deleteLoginProfile(request: LoginProfileApi.DeleteLoginProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, LoginProfileApi.DeleteLoginProfileError>`
- **Wire**: `POST /?Action=DeleteLoginProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `LoginProfileApi.DeleteLoginProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoginProfileApi.DeleteLoginProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLoginProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLoginProfileRequest` | `actionDeleteLoginProfileRequestSchema` | `src/models/action-delete-login-profile-request.ts` |

### getLoginProfile

- **Signature**: `getLoginProfile(request: LoginProfileApi.GetLoginProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, LoginProfileApi.GetLoginProfileError>`
- **Wire**: `POST /?Action=GetLoginProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `LoginProfileApi.GetLoginProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoginProfileApi.GetLoginProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetLoginProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetLoginProfileRequest` | `actionGetLoginProfileRequestSchema` | `src/models/action-get-login-profile-request.ts` |

### updateLoginProfile

- **Signature**: `updateLoginProfile(request: LoginProfileApi.UpdateLoginProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, LoginProfileApi.UpdateLoginProfileError>`
- **Wire**: `POST /?Action=UpdateLoginProfile`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `LoginProfileApi.UpdateLoginProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoginProfileApi.UpdateLoginProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateLoginProfileRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateLoginProfileRequest` | `actionUpdateLoginProfileRequestSchema` | `src/models/action-update-login-profile-request.ts` |

