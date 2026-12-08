<!-- Generated file — do not edit; regenerated with the SDK. -->

# OpenIdConnectProvider — operations

Accessor: `client.openIdConnectProvider` · Source: `src/resources/open-id-connect-provider.ts` · 6 operations · Request and error types: namespace `OpenIdConnectProvider`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createOpenIdConnectProvider

- **Signature**: `createOpenIdConnectProvider(request: OpenIdConnectProvider.CreateOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, OpenIdConnectProvider.CreateOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=CreateOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `OpenIdConnectProvider.CreateOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenIdConnectProvider.CreateOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateOpenIdConnectProviderRequest` | `actionCreateOpenIdConnectProviderRequestSchema` | `src/models/action-create-open-id-connect-provider-request.ts` |

### deleteOpenIdConnectProvider

- **Signature**: `deleteOpenIdConnectProvider(request: OpenIdConnectProvider.DeleteOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, OpenIdConnectProvider.DeleteOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=DeleteOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `OpenIdConnectProvider.DeleteOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenIdConnectProvider.DeleteOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteOpenIdConnectProviderRequest` | `actionDeleteOpenIdConnectProviderRequestSchema` | `src/models/action-delete-open-id-connect-provider-request.ts` |

### getOpenIdConnectProvider

- **Signature**: `getOpenIdConnectProvider(request: OpenIdConnectProvider.GetOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, OpenIdConnectProvider.GetOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=GetOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `OpenIdConnectProvider.GetOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenIdConnectProvider.GetOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetOpenIdConnectProviderRequest` | `actionGetOpenIdConnectProviderRequestSchema` | `src/models/action-get-open-id-connect-provider-request.ts` |

### listOpenIdConnectProviders

- **Signature**: `listOpenIdConnectProviders(request: OpenIdConnectProvider.ListOpenIdConnectProvidersRequest, options?: RequestOptions): ApiPromise<undefined, OpenIdConnectProvider.ListOpenIdConnectProvidersError>`
- **Wire**: `POST /?Action=ListOpenIDConnectProviders`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `OpenIdConnectProvider.ListOpenIdConnectProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenIdConnectProvider.ListOpenIdConnectProvidersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListOpenIdConnectProvidersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListOpenIdConnectProvidersRequest` | `actionListOpenIdConnectProvidersRequestSchema` | `src/models/action-list-open-id-connect-providers-request.ts` |

### tagOpenIdConnectProvider

- **Signature**: `tagOpenIdConnectProvider(request: OpenIdConnectProvider.TagOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, OpenIdConnectProvider.TagOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=TagOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `OpenIdConnectProvider.TagOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenIdConnectProvider.TagOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagOpenIdConnectProviderRequest` | `actionTagOpenIdConnectProviderRequestSchema` | `src/models/action-tag-open-id-connect-provider-request.ts` |

### untagOpenIdConnectProvider

- **Signature**: `untagOpenIdConnectProvider(request: OpenIdConnectProvider.UntagOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, OpenIdConnectProvider.UntagOpenIdConnectProviderError>`
- **Wire**: `POST /?Action=UntagOpenIDConnectProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `OpenIdConnectProvider.UntagOpenIdConnectProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenIdConnectProvider.UntagOpenIdConnectProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagOpenIdConnectProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagOpenIdConnectProviderRequest` | `actionUntagOpenIdConnectProviderRequestSchema` | `src/models/action-untag-open-id-connect-provider-request.ts` |

