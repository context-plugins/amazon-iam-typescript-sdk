<!-- Generated file — do not edit; regenerated with the SDK. -->

# SamlProvider — operations

Accessor: `client.samlProvider` · Source: `src/resources/saml-provider.ts` · 7 operations · Request and error types: namespace `SamlProvider`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iam`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSamlProvider

- **Signature**: `createSamlProvider(request: SamlProvider.CreateSamlProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, SamlProvider.CreateSamlProviderError>`
- **Wire**: `POST /?Action=CreateSAMLProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.CreateSamlProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.CreateSamlProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateSamlProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateSamlProviderRequest` | `actionCreateSamlProviderRequestSchema` | `src/models/action-create-saml-provider-request.ts` |

### deleteSamlProvider

- **Signature**: `deleteSamlProvider(request: SamlProvider.DeleteSamlProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, SamlProvider.DeleteSamlProviderError>`
- **Wire**: `POST /?Action=DeleteSAMLProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.DeleteSamlProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.DeleteSamlProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSamlProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSamlProviderRequest` | `actionDeleteSamlProviderRequestSchema` | `src/models/action-delete-saml-provider-request.ts` |

### getSamlProvider

- **Signature**: `getSamlProvider(request: SamlProvider.GetSamlProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, SamlProvider.GetSamlProviderError>`
- **Wire**: `POST /?Action=GetSAMLProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.GetSamlProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.GetSamlProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetSamlProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetSamlProviderRequest` | `actionGetSamlProviderRequestSchema` | `src/models/action-get-saml-provider-request.ts` |

### listSamlProviders

- **Signature**: `listSamlProviders(request: SamlProvider.ListSamlProvidersRequest, options?: RequestOptions): ApiPromise<undefined, SamlProvider.ListSamlProvidersError>`
- **Wire**: `POST /?Action=ListSAMLProviders`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.ListSamlProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.ListSamlProvidersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListSamlProvidersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListSamlProvidersRequest` | `actionListSamlProvidersRequestSchema` | `src/models/action-list-saml-providers-request.ts` |

### tagSamlProvider

- **Signature**: `tagSamlProvider(request: SamlProvider.TagSamlProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, SamlProvider.TagSamlProviderError>`
- **Wire**: `POST /?Action=TagSAMLProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.TagSamlProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.TagSamlProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTagSamlProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTagSamlProviderRequest` | `actionTagSamlProviderRequestSchema` | `src/models/action-tag-saml-provider-request.ts` |

### untagSamlProvider

- **Signature**: `untagSamlProvider(request: SamlProvider.UntagSamlProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, SamlProvider.UntagSamlProviderError>`
- **Wire**: `POST /?Action=UntagSAMLProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.UntagSamlProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.UntagSamlProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUntagSamlProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUntagSamlProviderRequest` | `actionUntagSamlProviderRequestSchema` | `src/models/action-untag-saml-provider-request.ts` |

### updateSamlProvider

- **Signature**: `updateSamlProvider(request: SamlProvider.UpdateSamlProviderRequestParams, options?: RequestOptions): ApiPromise<undefined, SamlProvider.UpdateSamlProviderError>`
- **Wire**: `POST /?Action=UpdateSAMLProvider`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIamError` with `kind: "api"`, an instance of `SamlProvider.UpdateSamlProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SamlProvider.UpdateSamlProviderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateSamlProviderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateSamlProviderRequest` | `actionUpdateSamlProviderRequestSchema` | `src/models/action-update-saml-provider-request.ts` |

