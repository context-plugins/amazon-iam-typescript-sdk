# Reference

> Source: [AmazonIamClient](src/client.ts)

## AccessKeys

> Source: [AccessKeys](src/resources/access-keys.ts)

<details>
<summary><code>createAccessKey(request: AccessKeys.CreateAccessKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessKeys.CreateAccessKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon Web Services secret access key and corresponding Amazon Web Services access key ID for the specified user. The default status for new keys is Active. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials. This is true even if the Amazon Web Services account has no associated users. For information about quotas on the number of keys you can create, see IAM and STS quotas in the IAM User Guide. To ensure the security of your Amazon Web Services account, the secret access key is accessible only during key and user creation. You must save the key (for example, in a text file) if you want to be able to access it again. If a secret key is lost, you can delete the access keys for the associated user and then create new keys.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessKeys.createAccessKey({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AccessKeys.CreateAccessKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessKeys.createAccessKey({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateAccessKeyRequest](src/models/action-create-access-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessKeys.createAccessKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessKeys.CreateAccessKeyError](src/resources/access-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessKeys.createAccessKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessKeys.CreateAccessKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessKey(request: AccessKeys.DeleteAccessKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessKeys.DeleteAccessKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the access key pair associated with the specified IAM user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessKeys.deleteAccessKey({ body2: { accessKeyId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type AccessKeys.DeleteAccessKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessKeys
  .deleteAccessKey({ body2: { accessKeyId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteAccessKeyRequest](src/models/action-delete-access-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessKeys.deleteAccessKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessKeys.DeleteAccessKeyError](src/resources/access-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessKeys.deleteAccessKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessKeys.DeleteAccessKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessKeys(request: AccessKeys.ListAccessKeysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessKeys.ListAccessKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the access key IDs associated with the specified IAM user. If there is none, the operation returns an empty list. Although each user is limited to a small number of keys, you can still paginate the results using the MaxItems and Marker parameters. If the UserName is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. If a temporary access key is used, then UserName is required. If a long-term key is assigned to the user, then UserName is not required. This operation works for access keys under the Amazon Web Services account. If the Amazon Web Services account has no associated users, the root user returns it's own access key IDs by running this command. To ensure the security of your Amazon Web Services account, the secret access key is accessible only during key and user creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessKeys.listAccessKeys({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AccessKeys.ListAccessKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessKeys.listAccessKeys({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListAccessKeysRequest](src/models/action-list-access-keys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessKeys.listAccessKeys(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessKeys.ListAccessKeysError](src/resources/access-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessKeys.listAccessKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessKeys.ListAccessKeysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccessKey(request: AccessKeys.UpdateAccessKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccessKeys.UpdateAccessKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the status of the specified access key from Active to Inactive, or vice versa. This operation can be used to disable a user's key as part of a key rotation workflow. If the UserName is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. If a temporary access key is used, then UserName is required. If a long-term key is assigned to the user, then UserName is not required. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users. For information about rotating keys, see Managing keys and certificates in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accessKeys.updateAccessKey({
    body2: { accessKeyId: "some example string", status: StatusVariantAkjshq.Active },
  });
} catch (err) {
  // TODO: Handle 'err' of type AccessKeys.UpdateAccessKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessKeys
  .updateAccessKey({ body2: { accessKeyId: "some example string", status: StatusVariantAkjshq.Active } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateAccessKeyRequest](src/models/action-update-access-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessKeys.updateAccessKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccessKeys.UpdateAccessKeyError](src/resources/access-keys.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessKeys.updateAccessKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccessKeys.UpdateAccessKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AccountPasswordPolicy

> Source: [AccountPasswordPolicy](src/resources/account-password-policy.ts)

<details>
<summary><code>deleteAccountPasswordPolicy(request: AccountPasswordPolicy.DeleteAccountPasswordPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AccountPasswordPolicy.DeleteAccountPasswordPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the password policy for the Amazon Web Services account. There are no parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountPasswordPolicy.deleteAccountPasswordPolicy({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AccountPasswordPolicy.DeleteAccountPasswordPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPasswordPolicy.deleteAccountPasswordPolicy({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteAccountPasswordPolicyRequest](src/models/action-delete-account-password-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPasswordPolicy.deleteAccountPasswordPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountPasswordPolicy.DeleteAccountPasswordPolicyError](src/resources/account-password-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPasswordPolicy.deleteAccountPasswordPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountPasswordPolicy.DeleteAccountPasswordPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountPasswordPolicy(request: AccountPasswordPolicy.GetAccountPasswordPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, AccountPasswordPolicy.GetAccountPasswordPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the password policy for the Amazon Web Services account. This tells you the complexity requirements and mandatory rotation periods for the IAM user passwords in your account. For more information about using a password policy, see Managing an IAM password policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountPasswordPolicy.getAccountPasswordPolicy({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AccountPasswordPolicy.GetAccountPasswordPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPasswordPolicy.getAccountPasswordPolicy({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetAccountPasswordPolicyRequest](src/models/action-get-account-password-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPasswordPolicy.getAccountPasswordPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountPasswordPolicy.GetAccountPasswordPolicyError](src/resources/account-password-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPasswordPolicy.getAccountPasswordPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountPasswordPolicy.GetAccountPasswordPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccountPasswordPolicy(request: AccountPasswordPolicy.UpdateAccountPasswordPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AccountPasswordPolicy.UpdateAccountPasswordPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the password policy settings for the Amazon Web Services account. This operation does not support partial updates. No parameters are required, but if you do not specify a parameter, that parameter's value reverts to its default value. See the Request Parameters section for each parameter's default value. Also note that some parameters do not allow the default parameter to be explicitly set. Instead, to invoke the default value, do not include that parameter when you invoke the operation. For more information about using a password policy, see Managing an IAM password policy in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.accountPasswordPolicy.updateAccountPasswordPolicy({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AccountPasswordPolicy.UpdateAccountPasswordPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountPasswordPolicy.updateAccountPasswordPolicy({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateAccountPasswordPolicyRequest](src/models/action-update-account-password-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountPasswordPolicy.updateAccountPasswordPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AccountPasswordPolicy.UpdateAccountPasswordPolicyError](src/resources/account-password-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountPasswordPolicy.updateAccountPasswordPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AccountPasswordPolicy.UpdateAccountPasswordPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Crl

> Source: [Crl](src/resources/crl.ts)

<details>
<summary><code>deleteCrl(request: Crl.DeleteCrlRequest, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Crl.DeleteCrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a certificate revocation list (CRL). Required permissions: rolesanywhere:DeleteCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crl.deleteCrl({ crlId: "some example string" });
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Crl.DeleteCrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crl.deleteCrl({ crlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crlId</code> | <code>string</code> | The unique identifier of the certificate revocation list (CRL). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crl.deleteCrl(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Crl.DeleteCrlError](src/resources/crl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crl.deleteCrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Crl.DeleteCrlError&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCrl(request: Crl.GetCrlRequest, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Crl.GetCrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a certificate revocation list (CRL). Required permissions: rolesanywhere:GetCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crl.getCrl({ crlId: "some example string" });
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Crl.GetCrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crl.getCrl({ crlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crlId</code> | <code>string</code> | The unique identifier of the certificate revocation list (CRL). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crl.getCrl(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Crl.GetCrlError](src/resources/crl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crl.getCrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Crl.GetCrlError&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importCrl(request?: Crl.ImportCrlRequest, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Crl.ImportCrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials. Required permissions: rolesanywhere:ImportCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crl.importCrl();
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Crl.ImportCrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crl.importCrl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CrlsRequest](src/models/crls-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crl.importCrl(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Crl.ImportCrlError](src/resources/crl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crl.importCrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Crl.ImportCrlError&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCrls(request?: Crl.ListCrlsRequest, options?: RequestOptions): ApiPromise&lt;ListCrlsResponse, Crl.ListCrlsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListCrls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crl.listCrls();
  // TODO: Handle 'response' of type ListCrlsResponse
} catch (err) {
  // TODO: Handle 'err' of type Crl.ListCrlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crl.listCrls().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCrlsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crl.listCrls(request)`

- **OnSuccess**: <code>[ListCrlsResponse](src/models/list-crls-response.ts)</code>
- **OnError**: throws <code>[Crl.ListCrlsError](src/resources/crl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crl.listCrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCrlsResponse, Crl.ListCrlsError&gt;</code>, with `result.value` of type <code>[ListCrlsResponse](src/models/list-crls-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCrl(request: Crl.UpdateCrlRequest, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Crl.UpdateCrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate authority (CA). IAM Roles Anywhere validates against the CRL before issuing credentials. Required permissions: rolesanywhere:UpdateCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.crl.updateCrl({ crlId: "some example string" });
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Crl.UpdateCrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.crl.updateCrl({ crlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crlId</code> | <code>string</code> | The unique identifier of the certificate revocation list (CRL). |
| <code>body?</code> | <code>[CrlRequest](src/models/crl-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.crl.updateCrl(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Crl.UpdateCrlError](src/resources/crl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.crl.updateCrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Crl.UpdateCrlError&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DelegationRequestApi

> Source: [DelegationRequestApi](src/resources/delegation-request-api.ts)

<details>
<summary><code>acceptDelegationRequest(request: DelegationRequestApi.AcceptDelegationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.AcceptDelegationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a delegation request, granting the requested temporary access. Once the delegation request is accepted, it is eligible to send the exchange token to the partner. The SendDelegationToken API has to be explicitly called to send the delegation token. At the time of acceptance, IAM records the details and the state of the identity that called this API. This is the identity that gets mapped to the delegated credential. An accepted request may be rejected before the exchange token is sent to the partner.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.acceptDelegationRequest({
    body2: { delegationRequestId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.AcceptDelegationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi
  .acceptDelegationRequest({ body2: { delegationRequestId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAcceptDelegationRequestRequest](src/models/action-accept-delegation-request-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.acceptDelegationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.AcceptDelegationRequestError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.acceptDelegationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.AcceptDelegationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateDelegationRequest(request: DelegationRequestApi.AssociateDelegationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.AssociateDelegationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a delegation request with the current identity. If the partner that created the delegation request has specified the owner account during creation, only an identity from that owner account can call the AssociateDelegationRequest API for the specified delegation request. Once the AssociateDelegationRequest API call is successful, the ARN of the current calling identity will be stored as the ownerId of the request. If the partner that created the delegation request has not specified the owner account during creation, any caller from any account can call the AssociateDelegationRequest API for the delegation request. Once this API call is successful, the ARN of the current calling identity will be stored as the ownerId and the Amazon Web Services account ID of the current calling identity will be stored as the ownerAccount of the request. For more details, see Managing Permissions for Delegation Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.associateDelegationRequest({
    body2: { delegationRequestId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.AssociateDelegationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi
  .associateDelegationRequest({ body2: { delegationRequestId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAssociateDelegationRequestRequest](src/models/action-associate-delegation-request-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.associateDelegationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.AssociateDelegationRequestError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.associateDelegationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.AssociateDelegationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDelegationRequest(request: DelegationRequestApi.CreateDelegationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.CreateDelegationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IAM delegation request for temporary access delegation. This API is not available for general use. In order to use this API, a caller first need to go through an onboarding process described in the partner onboarding documentation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.createDelegationRequest({
    body2: {
      description: "some example string",
      permissions: {},
      requestorWorkflowId: "some example string",
      notificationChannel: "some example string",
      sessionDuration: 1,
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.CreateDelegationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi
  .createDelegationRequest({
    body2: {
      description: "some example string",
      permissions: {},
      requestorWorkflowId: "some example string",
      notificationChannel: "some example string",
      sessionDuration: 1,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDelegationRequestRequest](src/models/action-create-delegation-request-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.createDelegationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.CreateDelegationRequestError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.createDelegationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.CreateDelegationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDelegationRequest(request: DelegationRequestApi.GetDelegationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.GetDelegationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a specific delegation request. If a delegation request has no owner or owner account, GetDelegationRequest for that delegation request can be called by any account. If the owner account is assigned but there is no owner id, only identities within that owner account can call GetDelegationRequest for the delegation request. Once the delegation request is fully owned, the owner of the request gets a default permission to get that delegation request. For more details, see Managing Permissions for Delegation Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.getDelegationRequest({
    body2: { delegationRequestId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.GetDelegationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi
  .getDelegationRequest({ body2: { delegationRequestId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetDelegationRequestRequest](src/models/action-get-delegation-request-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.getDelegationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.GetDelegationRequestError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.getDelegationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.GetDelegationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDelegationRequests(request: DelegationRequestApi.ListDelegationRequestsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.ListDelegationRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists delegation requests based on the specified criteria. If a delegation request has no owner, even if it is assigned to a specific account, it will not be part of the ListDelegationRequests output for that account. For more details, see Managing Permissions for Delegation Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.listDelegationRequests({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.ListDelegationRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi.listDelegationRequests({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListDelegationRequestsRequest](src/models/action-list-delegation-requests-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.listDelegationRequests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.ListDelegationRequestsError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.listDelegationRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.ListDelegationRequestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectDelegationRequest(request: DelegationRequestApi.RejectDelegationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.RejectDelegationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects a delegation request, denying the requested temporary access. Once a request is rejected, it cannot be accepted or updated later. Rejected requests expire after 7 days. When rejecting a request, an optional explanation can be added using the Notes request parameter. For more details, see Managing Permissions for Delegation Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.rejectDelegationRequest({
    body2: { delegationRequestId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.RejectDelegationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi
  .rejectDelegationRequest({ body2: { delegationRequestId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRejectDelegationRequestRequest](src/models/action-reject-delegation-request-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.rejectDelegationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.RejectDelegationRequestError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.rejectDelegationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.RejectDelegationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDelegationRequest(request: DelegationRequestApi.UpdateDelegationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DelegationRequestApi.UpdateDelegationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing delegation request with additional information. When the delegation request is updated, it reaches the PENDING_APPROVAL state. Once a delegation request has an owner, that owner gets a default permission to update the delegation request. For more details, see Managing Permissions for Delegation Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delegationRequestApi.updateDelegationRequest({
    body2: { delegationRequestId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DelegationRequestApi.UpdateDelegationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegationRequestApi
  .updateDelegationRequest({ body2: { delegationRequestId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateDelegationRequestRequest](src/models/action-update-delegation-request-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegationRequestApi.updateDelegationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DelegationRequestApi.UpdateDelegationRequestError](src/resources/delegation-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegationRequestApi.updateDelegationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DelegationRequestApi.UpdateDelegationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Disable

> Source: [Disable](src/resources/disable.ts)

<details>
<summary><code>disableCrl(request: Disable.DisableCrlRequest, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Disable.DisableCrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables a certificate revocation list (CRL). Required permissions: rolesanywhere:DisableCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.disable.disableCrl({ crlId: "some example string" });
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Disable.DisableCrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.disable.disableCrl({ crlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crlId</code> | <code>string</code> | The unique identifier of the certificate revocation list (CRL). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.disable.disableCrl(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Disable.DisableCrlError](src/resources/disable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.disable.disableCrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Disable.DisableCrlError&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableProfile(request: Disable.DisableProfileRequest, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Disable.DisableProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables a profile. When disabled, temporary credential requests with this profile fail. Required permissions: rolesanywhere:DisableProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.disable.disableProfile({ profileId: "some example string" });
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Disable.DisableProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.disable.disableProfile({ profileId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.disable.disableProfile(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Disable.DisableProfileError](src/resources/disable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.disable.disableProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Disable.DisableProfileError&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableTrustAnchor(request: Disable.DisableTrustAnchorRequest, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Disable.DisableTrustAnchorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables a trust anchor. When disabled, temporary credential requests specifying this trust anchor are unauthorized. Required permissions: rolesanywhere:DisableTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.disable.disableTrustAnchor({ trustAnchorId: "some example string" });
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Disable.DisableTrustAnchorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.disable
  .disableTrustAnchor({ trustAnchorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trustAnchorId</code> | <code>string</code> | The unique identifier of the trust anchor. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.disable.disableTrustAnchor(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Disable.DisableTrustAnchorError](src/resources/disable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.disable.disableTrustAnchor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Disable.DisableTrustAnchorError&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Enable

> Source: [Enable](src/resources/enable.ts)

<details>
<summary><code>enableCrl(request: Enable.EnableCrlRequest, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Enable.EnableCrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables a certificate revocation list (CRL). When enabled, certificates stored in the CRL are unauthorized to receive session credentials. Required permissions: rolesanywhere:EnableCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enable.enableCrl({ crlId: "some example string" });
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Enable.EnableCrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enable.enableCrl({ crlId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>crlId</code> | <code>string</code> | The unique identifier of the certificate revocation list (CRL). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enable.enableCrl(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Enable.EnableCrlError](src/resources/enable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enable.enableCrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Enable.EnableCrlError&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableProfile(request: Enable.EnableProfileRequest, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Enable.EnableProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables temporary credential requests for a profile. Required permissions: rolesanywhere:EnableProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enable.enableProfile({ profileId: "some example string" });
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Enable.EnableProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enable.enableProfile({ profileId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enable.enableProfile(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Enable.EnableProfileError](src/resources/enable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enable.enableProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Enable.EnableProfileError&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableTrustAnchor(request: Enable.EnableTrustAnchorRequest, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Enable.EnableTrustAnchorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables a trust anchor. When enabled, certificates in the trust anchor chain are authorized for trust validation. Required permissions: rolesanywhere:EnableTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enable.enableTrustAnchor({ trustAnchorId: "some example string" });
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Enable.EnableTrustAnchorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enable.enableTrustAnchor({ trustAnchorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trustAnchorId</code> | <code>string</code> | The unique identifier of the trust anchor. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enable.enableTrustAnchor(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Enable.EnableTrustAnchorError](src/resources/enable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enable.enableTrustAnchor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Enable.EnableTrustAnchorError&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GroupPolicy

> Source: [GroupPolicy](src/resources/group-policy.ts)

<details>
<summary><code>attachGroupPolicy(request: GroupPolicy.AttachGroupPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GroupPolicy.AttachGroupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified managed policy to the specified IAM group. You use this operation to attach a managed policy to a group. To embed an inline policy in a group, use PutGroupPolicy . As a best practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the IAM User Guide. For more information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groupPolicy.attachGroupPolicy({
    body2: { groupName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GroupPolicy.AttachGroupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupPolicy
  .attachGroupPolicy({ body2: { groupName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAttachGroupPolicyRequest](src/models/action-attach-group-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupPolicy.attachGroupPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GroupPolicy.AttachGroupPolicyError](src/resources/group-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupPolicy.attachGroupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GroupPolicy.AttachGroupPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroupPolicy(request: GroupPolicy.DeleteGroupPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GroupPolicy.DeleteGroupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified inline policy that is embedded in the specified IAM group. A group can also have managed policies attached to it. To detach a managed policy from a group, use DetachGroupPolicy. For more information about policies, refer to Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groupPolicy.deleteGroupPolicy({
    body2: { groupName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GroupPolicy.DeleteGroupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupPolicy
  .deleteGroupPolicy({ body2: { groupName: "some example string", policyName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteGroupPolicyRequest](src/models/action-delete-group-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupPolicy.deleteGroupPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GroupPolicy.DeleteGroupPolicyError](src/resources/group-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupPolicy.deleteGroupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GroupPolicy.DeleteGroupPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachGroupPolicy(request: GroupPolicy.DetachGroupPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GroupPolicy.DetachGroupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified managed policy from the specified IAM group. A group can also have inline policies embedded with it. To delete an inline policy, use DeleteGroupPolicy. For information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groupPolicy.detachGroupPolicy({
    body2: { groupName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GroupPolicy.DetachGroupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupPolicy
  .detachGroupPolicy({ body2: { groupName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetachGroupPolicyRequest](src/models/action-detach-group-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupPolicy.detachGroupPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GroupPolicy.DetachGroupPolicyError](src/resources/group-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupPolicy.detachGroupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GroupPolicy.DetachGroupPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupPolicy(request: GroupPolicy.GetGroupPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GroupPolicy.GetGroupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified inline policy document that is embedded in the specified IAM group. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding automatically. An IAM group can also have managed policies attached to it. To retrieve a managed policy document that is attached to a group, use GetPolicy to determine the policy's default version, then use GetPolicyVersion to retrieve the policy document. For more information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groupPolicy.getGroupPolicy({
    body2: { groupName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GroupPolicy.GetGroupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupPolicy
  .getGroupPolicy({ body2: { groupName: "some example string", policyName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetGroupPolicyRequest](src/models/action-get-group-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupPolicy.getGroupPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GroupPolicy.GetGroupPolicyError](src/resources/group-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupPolicy.getGroupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GroupPolicy.GetGroupPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupPolicies(request: GroupPolicy.ListGroupPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GroupPolicy.ListGroupPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the names of the inline policies that are embedded in the specified IAM group. An IAM group can also have managed policies attached to it. To list the managed policies that are attached to a group, use ListAttachedGroupPolicies. For more information about policies, see Managed policies and inline policies in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. If there are no inline policies embedded with the specified group, the operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groupPolicy.listGroupPolicies({ body2: { groupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type GroupPolicy.ListGroupPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupPolicy
  .listGroupPolicies({ body2: { groupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListGroupPoliciesRequest](src/models/action-list-group-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupPolicy.listGroupPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GroupPolicy.ListGroupPoliciesError](src/resources/group-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupPolicy.listGroupPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GroupPolicy.ListGroupPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putGroupPolicy(request: GroupPolicy.PutGroupPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, GroupPolicy.PutGroupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates an inline policy document that is embedded in the specified IAM group. A user can also have managed policies attached to it. To attach a managed policy to a group, use AttachGroupPolicy . To create a new managed policy, use CreatePolicy . For information about policies, see Managed policies and inline policies in the IAM User Guide. For information about the maximum number of inline policies that you can embed in a group, see IAM and STS quotas in the IAM User Guide. Because policy documents can be large, you should use POST rather than GET when calling PutGroupPolicy. For general information about using the Query API with IAM, see Making query requests in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groupPolicy.putGroupPolicy({
    body2: {
      groupName: "some example string",
      policyName: "some example string",
      policyDocument: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type GroupPolicy.PutGroupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupPolicy
  .putGroupPolicy({
    body2: {
      groupName: "some example string",
      policyName: "some example string",
      policyDocument: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPutGroupPolicyRequest](src/models/action-put-group-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupPolicy.putGroupPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GroupPolicy.PutGroupPolicyError](src/resources/group-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupPolicy.putGroupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GroupPolicy.PutGroupPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Groups

> Source: [Groups](src/resources/groups.ts)

<details>
<summary><code>addUserToGroup(request: Groups.AddUserToGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.AddUserToGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified user to the specified group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.addUserToGroup({
    body2: { groupName: "some example string", userName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Groups.AddUserToGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .addUserToGroup({ body2: { groupName: "some example string", userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddUserToGroupRequest](src/models/action-add-user-to-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.addUserToGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.AddUserToGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.addUserToGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.AddUserToGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGroup(request: Groups.CreateGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.CreateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new group. For information about the number of groups you can create, see IAM and STS quotas in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.createGroup({ body2: { groupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Groups.CreateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.createGroup({ body2: { groupName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateGroupRequest](src/models/action-create-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.createGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.CreateGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.createGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.CreateGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroup(request: Groups.DeleteGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.DeleteGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified IAM group. The group must not contain any users or have any attached policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.deleteGroup({ body2: { groupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Groups.DeleteGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.deleteGroup({ body2: { groupName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteGroupRequest](src/models/action-delete-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.deleteGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.DeleteGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.deleteGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.DeleteGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroup(request: Groups.GetGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.GetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of IAM users that are in the specified IAM group. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.getGroup({ body2: { groupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Groups.GetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.getGroup({ body2: { groupName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetGroupRequest](src/models/action-get-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.getGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.GetGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.getGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.GetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups(request: Groups.ListGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.ListGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IAM groups that have the specified path prefix. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.listGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Groups.ListGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.listGroups({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListGroupsRequest](src/models/action-list-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.listGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.ListGroupsError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.listGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.ListGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupsForUser(request: Groups.ListGroupsForUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.ListGroupsForUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IAM groups that the specified IAM user belongs to. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.listGroupsForUser({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Groups.ListGroupsForUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .listGroupsForUser({ body2: { userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListGroupsForUserRequest](src/models/action-list-groups-for-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.listGroupsForUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.ListGroupsForUserError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.listGroupsForUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.ListGroupsForUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeUserFromGroup(request: Groups.RemoveUserFromGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.RemoveUserFromGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified user from the specified group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.removeUserFromGroup({
    body2: { groupName: "some example string", userName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Groups.RemoveUserFromGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .removeUserFromGroup({ body2: { groupName: "some example string", userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveUserFromGroupRequest](src/models/action-remove-user-from-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.removeUserFromGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.RemoveUserFromGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.removeUserFromGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.RemoveUserFromGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroup(request: Groups.UpdateGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Groups.UpdateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name and/or the path of the specified IAM group. You should understand the implications of changing a group's path or name. For more information, see Renaming users and groups in the IAM User Guide. The person making the request (the principal), must have permission to change the role group with the old name and the new name. For example, to change the group named Managers to MGRs, the principal must have a policy that allows them to update both groups. If the principal has permission to update the Managers group, but not the MGRs group, then the update fails. For more information about permissions, see Access management.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.groups.updateGroup({ body2: { groupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Groups.UpdateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups.updateGroup({ body2: { groupName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateGroupRequest](src/models/action-update-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.updateGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Groups.UpdateGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.updateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Groups.UpdateGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InstanceProfileApi

> Source: [InstanceProfileApi](src/resources/instance-profile-api.ts)

<details>
<summary><code>createInstanceProfile(request: InstanceProfileApi.CreateInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.CreateInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new instance profile. For information about instance profiles, see Using roles for applications on Amazon EC2 in the IAM User Guide, and Instance profiles in the Amazon EC2 User Guide. For information about the number of instance profiles you can create, see IAM object quotas in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.createInstanceProfile({
    body2: { instanceProfileName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.CreateInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .createInstanceProfile({ body2: { instanceProfileName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateInstanceProfileRequest](src/models/action-create-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.createInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.CreateInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.createInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.CreateInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstanceProfile(request: InstanceProfileApi.DeleteInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.DeleteInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified instance profile. The instance profile must not have an associated role. Make sure that you do not have any Amazon EC2 instances running with the instance profile you are about to delete. Deleting a role or instance profile that is associated with a running instance will break any applications running on the instance. For more information about instance profiles, see Using instance profiles in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.deleteInstanceProfile({
    body2: { instanceProfileName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.DeleteInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .deleteInstanceProfile({ body2: { instanceProfileName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteInstanceProfileRequest](src/models/action-delete-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.deleteInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.DeleteInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.deleteInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.DeleteInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstanceProfile(request: InstanceProfileApi.GetInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.GetInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified instance profile, including the instance profile's path, GUID, ARN, and role. For more information about instance profiles, see Using instance profiles in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.getInstanceProfile({
    body2: { instanceProfileName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.GetInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .getInstanceProfile({ body2: { instanceProfileName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetInstanceProfileRequest](src/models/action-get-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.getInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.GetInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.getInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.GetInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceProfiles(request: InstanceProfileApi.ListInstanceProfilesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.ListInstanceProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the instance profiles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about instance profiles, see Using instance profiles in the IAM User Guide. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an instance profile, see GetInstanceProfile. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.listInstanceProfiles({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.ListInstanceProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi.listInstanceProfiles({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListInstanceProfilesRequest](src/models/action-list-instance-profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.listInstanceProfiles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.ListInstanceProfilesError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.listInstanceProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.ListInstanceProfilesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceProfilesForRole(request: InstanceProfileApi.ListInstanceProfilesForRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.ListInstanceProfilesForRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the instance profiles that have the specified associated IAM role. If there are none, the operation returns an empty list. For more information about instance profiles, go to Using instance profiles in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.listInstanceProfilesForRole({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.ListInstanceProfilesForRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .listInstanceProfilesForRole({ body2: { roleName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListInstanceProfilesForRoleRequest](src/models/action-list-instance-profiles-for-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.listInstanceProfilesForRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.ListInstanceProfilesForRoleError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.listInstanceProfilesForRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.ListInstanceProfilesForRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagInstanceProfile(request: InstanceProfileApi.TagInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.TagInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an IAM instance profile. If a tag with the same key name already exists, then that tag is overwritten with the new value. Each tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use tags to restrict access to only an IAM instance profile that has a specified tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Amazon Web Services always interprets the tag Value as a single string. If you need to store an array, y

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.tagInstanceProfile({
    body2: {
      instanceProfileName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.TagInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .tagInstanceProfile({
    body2: {
      instanceProfileName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagInstanceProfileRequest](src/models/action-tag-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.tagInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.TagInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.tagInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.TagInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagInstanceProfile(request: InstanceProfileApi.UntagInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.UntagInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the IAM instance profile. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.untagInstanceProfile({
    body2: { instanceProfileName: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.UntagInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .untagInstanceProfile({
    body2: { instanceProfileName: "some example string", tagKeys: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagInstanceProfileRequest](src/models/action-untag-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.untagInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.UntagInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.untagInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.UntagInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoginProfileApi

> Source: [LoginProfileApi](src/resources/login-profile-api.ts)

<details>
<summary><code>createLoginProfile(request: LoginProfileApi.CreateLoginProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoginProfileApi.CreateLoginProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a password for the specified IAM user. A password allows an IAM user to access Amazon Web Services services through the Amazon Web Services Management Console. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to create a password for any IAM user. Use ChangePassword to update your own existing password in the My Security Credentials page in the Amazon Web Services Management Console. For more information about managing passwords, see Managing passwords in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loginProfileApi.createLoginProfile({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type LoginProfileApi.CreateLoginProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loginProfileApi.createLoginProfile({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateLoginProfileRequest](src/models/action-create-login-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loginProfileApi.createLoginProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoginProfileApi.CreateLoginProfileError](src/resources/login-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loginProfileApi.createLoginProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoginProfileApi.CreateLoginProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoginProfile(request: LoginProfileApi.DeleteLoginProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoginProfileApi.DeleteLoginProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the password for the specified IAM user or root user, For more information, see Managing passwords for IAM users. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to delete a password for any IAM user. You can use ChangePassword to update, but not delete, your own password in the My Security Credentials page in the Amazon Web Services Management Console. Deleting a user's password does not prevent a user from accessing Amazon Web Services through the command line interface or the API. To prevent all user access, you must also either make any access keys inactive or delete them. For more information about making keys inactive or deleting them, see UpdateAccessKey and DeleteAccessKey.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loginProfileApi.deleteLoginProfile({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type LoginProfileApi.DeleteLoginProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loginProfileApi.deleteLoginProfile({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteLoginProfileRequest](src/models/action-delete-login-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loginProfileApi.deleteLoginProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoginProfileApi.DeleteLoginProfileError](src/resources/login-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loginProfileApi.deleteLoginProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoginProfileApi.DeleteLoginProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoginProfile(request: LoginProfileApi.GetLoginProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoginProfileApi.GetLoginProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the user name for the specified IAM user. A login profile is created when you create a password for the user to access the Amazon Web Services Management Console. If the user does not exist or does not have a password, the operation returns a 404 (NoSuchEntity) error. If you create an IAM user with access to the console, the CreateDate reflects the date you created the initial password for the user. If you create an IAM user with programmatic access, and then later add a password for the user to access the Amazon Web Services Management Console, the CreateDate reflects the initial password creation date. A user with programmatic access does not have a login profile unless you create a password for the user to access the Amazon Web Services Management Console.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loginProfileApi.getLoginProfile({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type LoginProfileApi.GetLoginProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loginProfileApi.getLoginProfile({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetLoginProfileRequest](src/models/action-get-login-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loginProfileApi.getLoginProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoginProfileApi.GetLoginProfileError](src/resources/login-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loginProfileApi.getLoginProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoginProfileApi.GetLoginProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLoginProfile(request: LoginProfileApi.UpdateLoginProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoginProfileApi.UpdateLoginProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the password for the specified IAM user. You can use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. Use ChangePassword to change your own password in the My Security Credentials page in the Amazon Web Services Management Console. For more information about modifying passwords, see Managing passwords in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loginProfileApi.updateLoginProfile({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type LoginProfileApi.UpdateLoginProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loginProfileApi
  .updateLoginProfile({ body2: { userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateLoginProfileRequest](src/models/action-update-login-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loginProfileApi.updateLoginProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoginProfileApi.UpdateLoginProfileError](src/resources/login-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loginProfileApi.updateLoginProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoginProfileApi.UpdateLoginProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MfaDeviceApi

> Source: [MfaDeviceApi](src/resources/mfa-device-api.ts)

<details>
<summary><code>enableMfaDevice(request: MfaDeviceApi.EnableMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MfaDeviceApi.EnableMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mfaDeviceApi.enableMfaDevice({
    body2: {
      userName: "some example string",
      serialNumber: "some example string",
      authenticationCode1: "some example string",
      authenticationCode2: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type MfaDeviceApi.EnableMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mfaDeviceApi
  .enableMfaDevice({
    body2: {
      userName: "some example string",
      serialNumber: "some example string",
      authenticationCode1: "some example string",
      authenticationCode2: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionEnableMfaDeviceRequest](src/models/action-enable-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mfaDeviceApi.enableMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MfaDeviceApi.EnableMfaDeviceError](src/resources/mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mfaDeviceApi.enableMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MfaDeviceApi.EnableMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMfaDevice(request: MfaDeviceApi.GetMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MfaDeviceApi.GetMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an MFA device for a specified user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mfaDeviceApi.getMfaDevice({ body2: { serialNumber: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type MfaDeviceApi.GetMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mfaDeviceApi
  .getMfaDevice({ body2: { serialNumber: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetMfaDeviceRequest](src/models/action-get-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mfaDeviceApi.getMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MfaDeviceApi.GetMfaDeviceError](src/resources/mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mfaDeviceApi.getMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MfaDeviceApi.GetMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMfaDevices(request: MfaDeviceApi.ListMfaDevicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MfaDeviceApi.ListMfaDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the MFA devices for an IAM user. If the request includes a IAM user name, then this operation lists all the MFA devices associated with the specified user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request for this operation. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mfaDeviceApi.listMfaDevices({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type MfaDeviceApi.ListMfaDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mfaDeviceApi.listMfaDevices({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListMfaDevicesRequest](src/models/action-list-mfa-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mfaDeviceApi.listMfaDevices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MfaDeviceApi.ListMfaDevicesError](src/resources/mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mfaDeviceApi.listMfaDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MfaDeviceApi.ListMfaDevicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagMfaDevice(request: MfaDeviceApi.TagMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MfaDeviceApi.TagMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an IAM virtual multi-factor authentication (MFA) device. If a tag with the same key name already exists, then that tag is overwritten with the new value. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use tags to restrict access to only an IAM virtual MFA device that has a specified tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Amazon Web Services always interprets the tag Value as a single string. I

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mfaDeviceApi.tagMfaDevice({
    body2: {
      serialNumber: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type MfaDeviceApi.TagMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mfaDeviceApi
  .tagMfaDevice({
    body2: {
      serialNumber: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagMfaDeviceRequest](src/models/action-tag-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mfaDeviceApi.tagMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MfaDeviceApi.TagMfaDeviceError](src/resources/mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mfaDeviceApi.tagMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MfaDeviceApi.TagMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagMfaDevice(request: MfaDeviceApi.UntagMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, MfaDeviceApi.UntagMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the IAM virtual multi-factor authentication (MFA) device. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mfaDeviceApi.untagMfaDevice({
    body2: { serialNumber: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type MfaDeviceApi.UntagMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mfaDeviceApi
  .untagMfaDevice({ body2: { serialNumber: "some example string", tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagMfaDeviceRequest](src/models/action-untag-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mfaDeviceApi.untagMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MfaDeviceApi.UntagMfaDeviceError](src/resources/mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mfaDeviceApi.untagMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MfaDeviceApi.UntagMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OpenIdConnectProvider

> Source: [OpenIdConnectProvider](src/resources/open-id-connect-provider.ts)

<details>
<summary><code>createOpenIdConnectProvider(request: OpenIdConnectProvider.CreateOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OpenIdConnectProvider.CreateOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IAM entity to describe an identity provider (IdP) that supports OpenID Connect (OIDC). The OIDC provider that you create with this operation can be used as a principal in a role's trust policy. Such a policy establishes a trust relationship between Amazon Web Services and the OIDC provider. If you are using an OIDC identity provider from Google, Facebook, or Amazon Cognito, you don't need to create a separate IAM identity provider. These OIDC identity providers are already built-in to Amazon Web Services and are available for your use. Instead, you can move directly to creating new roles using your identity provider. To learn more, see Creating a role for web identity or OpenID connect federation in the IAM User Guide. When you create the IAM OIDC provider, you specify the following: The URL of the OIDC identity provider (IdP) to trust A list of client IDs (also known as audiences) that identify the application or applications allowed to authenticate using the OIDC provider A list of tags that are attached to the specified IAM OIDC provider A list of thumbprints of one or more server certificates that the IdP uses You get all of this information from the OIDC IdP you wan

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.openIdConnectProvider.createOpenIdConnectProvider({ body2: { url: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type OpenIdConnectProvider.CreateOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openIdConnectProvider
  .createOpenIdConnectProvider({ body2: { url: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateOpenIdConnectProviderRequest](src/models/action-create-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openIdConnectProvider.createOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OpenIdConnectProvider.CreateOpenIdConnectProviderError](src/resources/open-id-connect-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openIdConnectProvider.createOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OpenIdConnectProvider.CreateOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOpenIdConnectProvider(request: OpenIdConnectProvider.DeleteOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OpenIdConnectProvider.DeleteOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an OpenID Connect identity provider (IdP) resource object in IAM. Deleting an IAM OIDC provider resource does not update any roles that reference the provider as a principal in their trust policies. Any attempt to assume a role that references a deleted provider fails. This operation is idempotent; it does not fail or return an error if you call the operation for a provider that does not exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.openIdConnectProvider.deleteOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type OpenIdConnectProvider.DeleteOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openIdConnectProvider
  .deleteOpenIdConnectProvider({ body2: { openIdConnectProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteOpenIdConnectProviderRequest](src/models/action-delete-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openIdConnectProvider.deleteOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OpenIdConnectProvider.DeleteOpenIdConnectProviderError](src/resources/open-id-connect-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openIdConnectProvider.deleteOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OpenIdConnectProvider.DeleteOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOpenIdConnectProvider(request: OpenIdConnectProvider.GetOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OpenIdConnectProvider.GetOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.openIdConnectProvider.getOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type OpenIdConnectProvider.GetOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openIdConnectProvider
  .getOpenIdConnectProvider({ body2: { openIdConnectProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetOpenIdConnectProviderRequest](src/models/action-get-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openIdConnectProvider.getOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OpenIdConnectProvider.GetOpenIdConnectProviderError](src/resources/open-id-connect-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openIdConnectProvider.getOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OpenIdConnectProvider.GetOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOpenIdConnectProviders(request: OpenIdConnectProvider.ListOpenIdConnectProvidersRequest, options?: RequestOptions): ApiPromise&lt;undefined, OpenIdConnectProvider.ListOpenIdConnectProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about the IAM OpenID Connect (OIDC) provider resource objects defined in the Amazon Web Services account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for an OIDC provider, see GetOpenIDConnectProvider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.openIdConnectProvider.listOpenIdConnectProviders({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type OpenIdConnectProvider.ListOpenIdConnectProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openIdConnectProvider.listOpenIdConnectProviders({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListOpenIdConnectProvidersRequest](src/models/action-list-open-id-connect-providers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openIdConnectProvider.listOpenIdConnectProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OpenIdConnectProvider.ListOpenIdConnectProvidersError](src/resources/open-id-connect-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openIdConnectProvider.listOpenIdConnectProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OpenIdConnectProvider.ListOpenIdConnectProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagOpenIdConnectProvider(request: OpenIdConnectProvider.TagOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OpenIdConnectProvider.TagOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an OpenID Connect (OIDC)-compatible identity provider. For more information about these providers, see About web identity federation. If a tag with the same key name already exists, then that tag is overwritten with the new value. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM identity-based and resource-based policies. You can use tags to restrict access to only an OIDC provider that has a specified tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created. For more information about tagging, see Tagging IAM resources in the IAM User Guide. A

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.openIdConnectProvider.tagOpenIdConnectProvider({
    body2: {
      openIdConnectProviderArn: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type OpenIdConnectProvider.TagOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openIdConnectProvider
  .tagOpenIdConnectProvider({
    body2: {
      openIdConnectProviderArn: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagOpenIdConnectProviderRequest](src/models/action-tag-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openIdConnectProvider.tagOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OpenIdConnectProvider.TagOpenIdConnectProviderError](src/resources/open-id-connect-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openIdConnectProvider.tagOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OpenIdConnectProvider.TagOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagOpenIdConnectProvider(request: OpenIdConnectProvider.UntagOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, OpenIdConnectProvider.UntagOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified OpenID Connect (OIDC)-compatible identity provider in IAM. For more information about OIDC providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.openIdConnectProvider.untagOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type OpenIdConnectProvider.UntagOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openIdConnectProvider
  .untagOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string", tagKeys: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagOpenIdConnectProviderRequest](src/models/action-untag-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openIdConnectProvider.untagOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[OpenIdConnectProvider.UntagOpenIdConnectProviderError](src/resources/open-id-connect-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openIdConnectProvider.untagOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, OpenIdConnectProvider.UntagOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acquireRole(request: Operations.AcquireRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AcquireRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IAM role from the specified role template. The new role takes its configuration—including its name, path, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—from the role template version that you specify. For more information about roles, see IAM roles in the IAM User Guide. If the template version defines parameters, use the ReplacementValues parameter to supply the values that the service substitutes into the role during creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.acquireRole({ body2: { templateArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcquireRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acquireRole({ body2: { templateArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAcquireRoleRequest](src/models/action-acquire-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acquireRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AcquireRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acquireRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AcquireRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addClientIdToOpenIdConnectProvider(request: Operations.AddClientIdToOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AddClientIdToOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource. This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.addClientIdToOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string", clientId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddClientIdToOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addClientIdToOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string", clientId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddClientIdToOpenIdConnectProviderRequest](src/models/action-add-client-id-to-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addClientIdToOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AddClientIdToOpenIdConnectProviderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addClientIdToOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AddClientIdToOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeRole(request: Operations.AssumeRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssumeRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. Permissions The temporary security credentials created by AssumeRole can be used to make API calls to any Amazon Web Services service with the following exception: You cannot call the Amazon Web Services STS GetFederationToken or GetSessionToken API operations. (Optional) You can pass inline or managed session policies to this operation. You can pass a single JSON policy document to use as an inline session policy. You can also specify up to 10 managed policy Amazon Resource Names (ARNs) to use as managed session policies. The plaintext that you use for both inline and managed session policies can't exceed 2,048 characters. Passing policies to this operation returns new temporary credentials. The resulting session's

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.assumeRole({
    body2: { roleArn: "some example string", roleSessionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeRole({ body2: { roleArn: "some example string", roleSessionName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAssumeRoleRequest](src/models/action-assume-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssumeRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssumeRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeRoleWithSaml(request: Operations.AssumeRoleWithSamlRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssumeRoleWithSamlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of temporary security credentials for users who have been authenticated via a SAML authentication response. This operation provides a mechanism for tying an enterprise identity store or directory to role-based Amazon Web Services access without user-specific credentials or configuration. For a comparison of AssumeRoleWithSAML with the other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. The temporary security credentials returned by this operation consist of an access key ID, a secret access key, and a security token. Applications can use these temporary security credentials to sign calls to Amazon Web Services services. AssumeRoleWithSAML will not work on IAM Identity Center managed roles. These roles' names start with AWSReservedSSO_. Session Duration By default, the temporary security credentials created by AssumeRoleWithSAML last for one hour. However, you can use the optional DurationSeconds parameter to specify the duration of your session. Your role session lasts for the duration that you specify, or until the time specified in the SAML authentication response's

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.assumeRoleWithSaml({
    body2: {
      roleArn: "some example string",
      principalArn: "some example string",
      samlAssertion: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeRoleWithSamlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeRoleWithSaml({
    body2: {
      roleArn: "some example string",
      principalArn: "some example string",
      samlAssertion: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAssumeRoleWithSamlRequest](src/models/action-assume-role-with-saml-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeRoleWithSaml(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssumeRoleWithSamlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeRoleWithSaml(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssumeRoleWithSamlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeRoleWithWebIdentity(request: Operations.AssumeRoleWithWebIdentityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssumeRoleWithWebIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of temporary security credentials for users who have been authenticated in a mobile or web application with a web identity provider. Example providers include the OAuth 2.0 providers Login with Amazon and Facebook, or any OpenID Connect-compatible identity provider such as Google or Amazon Cognito federated identities. For mobile applications, we recommend that you use Amazon Cognito. You can use Amazon Cognito with the Amazon Web Services SDK for iOS Developer Guide and the Amazon Web Services SDK for Android Developer Guide to uniquely identify a user. You can also supply the user with a consistent identity throughout the lifetime of an application. To learn more about Amazon Cognito, see Amazon Cognito identity pools in Amazon Cognito Developer Guide. Calling AssumeRoleWithWebIdentity does not require the use of Amazon Web Services security credentials. Therefore, you can distribute an application (for example, on mobile devices) that requests temporary security credentials without including long-term Amazon Web Services credentials in the application. You also don't need to deploy server-based proxy services that use long-term Amazon Web Services credentials. Inst

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.assumeRoleWithWebIdentity({
    body2: {
      roleArn: "some example string",
      roleSessionName: "some example string",
      webIdentityToken: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeRoleWithWebIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeRoleWithWebIdentity({
    body2: {
      roleArn: "some example string",
      roleSessionName: "some example string",
      webIdentityToken: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAssumeRoleWithWebIdentityRequest](src/models/action-assume-role-with-web-identity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeRoleWithWebIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssumeRoleWithWebIdentityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeRoleWithWebIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssumeRoleWithWebIdentityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeRoot(request: Operations.AssumeRootRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssumeRootError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of short term credentials you can use to perform privileged tasks on a member account in your organization. You must use credentials from an Organizations management account or a delegated administrator account for IAM to call AssumeRoot. You cannot use root user credentials to make this call. Before you can launch a privileged session, you must have centralized root access in your organization. For steps to enable this feature, see Centralize root access for member accounts in the IAM User Guide. The STS global endpoint is not supported for AssumeRoot. You must send this request to a Regional STS endpoint. For more information, see Endpoints. You can track AssumeRoot in CloudTrail logs to determine what actions were performed in a session. For more information, see Track privileged tasks in CloudTrail in the IAM User Guide. When granting access to privileged tasks you should only grant the necessary permissions required to perform that task. For more information, see Security best practices in IAM. In addition, you can use service control policies (SCPs) to manage and limit permissions in your organization. See General examples in the Organizations User Guide for mor

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.assumeRoot({
    body2: { targetPrincipal: "some example string", taskPolicyArn: {} },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeRootError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeRoot({ body2: { targetPrincipal: "some example string", taskPolicyArn: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAssumeRootRequest](src/models/action-assume-root-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeRoot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssumeRootError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeRoot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssumeRootError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>changePassword(request: Operations.ChangePasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ChangePasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the password of the IAM user who is calling this operation. This operation can be performed using the CLI, the Amazon Web Services API, or the My Security Credentials page in the Amazon Web Services Management Console. The Amazon Web Services account root user password is not affected by this operation. Use UpdateLoginProfile to use the CLI, the Amazon Web Services API, or the Users page in the IAM console to change the password for any IAM user. For more information about modifying passwords, see Managing passwords in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.changePassword({
    body2: { oldPassword: "some example string", newPassword: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ChangePasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .changePassword({ body2: { oldPassword: "some example string", newPassword: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionChangePasswordRequest](src/models/action-change-password-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.changePassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ChangePasswordError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.changePassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ChangePasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAccountAlias(request: Operations.CreateAccountAliasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateAccountAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an alias for your Amazon Web Services account. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createAccountAlias({ body2: { accountAlias: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateAccountAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createAccountAlias({ body2: { accountAlias: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateAccountAliasRequest](src/models/action-create-account-alias-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createAccountAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateAccountAliasError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createAccountAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateAccountAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProfile(request?: Operations.CreateProfileRequest, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Operations.CreateProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. Required permissions: rolesanywhere:CreateProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createProfile();
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProfilesRequest](src/models/profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createProfile(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateProfileError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Operations.CreateProfileError&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createServiceLinkedRole(request: Operations.CreateServiceLinkedRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateServiceLinkedRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see Using service-linked roles in the IAM User Guide. To attach a policy to this service-linked role, you must make the request using the Amazon Web Services service that depends on this role.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createServiceLinkedRole({ body2: { awsServiceName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateServiceLinkedRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createServiceLinkedRole({ body2: { awsServiceName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateServiceLinkedRoleRequest](src/models/action-create-service-linked-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createServiceLinkedRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateServiceLinkedRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createServiceLinkedRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateServiceLinkedRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTrustAnchor(request?: Operations.CreateTrustAnchorRequest, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Operations.CreateTrustAnchorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate authority (CA). You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. Required permissions: rolesanywhere:CreateTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createTrustAnchor();
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateTrustAnchorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createTrustAnchor().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TrustanchorsRequest](src/models/trustanchors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createTrustAnchor(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateTrustAnchorError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createTrustAnchor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Operations.CreateTrustAnchorError&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivateMfaDevice(request: Operations.DeactivateMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeactivateMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled. For more information about creating and working with virtual MFA devices, see Enabling a virtual multi-factor authentication (MFA) device in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deactivateMfaDevice({ body2: { serialNumber: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeactivateMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deactivateMfaDevice({ body2: { serialNumber: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeactivateMfaDeviceRequest](src/models/action-deactivate-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deactivateMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeactivateMfaDeviceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deactivateMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeactivateMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>decodeAuthorizationMessage(request: Operations.DecodeAuthorizationMessageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DecodeAuthorizationMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Decodes additional information about the authorization status of a request from an encoded message returned in response to an Amazon Web Services request. For example, if a user is not authorized to perform an operation that he or she has requested, the request returns a Client.UnauthorizedOperation response (an HTTP 403 response). Some Amazon Web Services operations additionally return an encoded message that can provide details about this authorization failure. Only certain Amazon Web Services operations return an encoded authorization message. The documentation for an individual operation indicates whether that operation returns an encoded message in addition to returning an HTTP code. The message is encoded because the details of the authorization status can contain privileged information that the user who requested the operation should not see. To decode an authorization status message, a user must be granted permissions through an IAM policy to request the DecodeAuthorizationMessage (sts:DecodeAuthorizationMessage) action. The decoded message includes the following type of information: Whether the request was denied due to an explicit deny or due to the absence of an explicit

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.decodeAuthorizationMessage({ body2: { encodedMessage: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DecodeAuthorizationMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .decodeAuthorizationMessage({ body2: { encodedMessage: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDecodeAuthorizationMessageRequest](src/models/action-decode-authorization-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.decodeAuthorizationMessage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DecodeAuthorizationMessageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.decodeAuthorizationMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DecodeAuthorizationMessageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccountAlias(request: Operations.DeleteAccountAliasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteAccountAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Amazon Web Services account alias. For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the Amazon Web Services Sign-In User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteAccountAlias({ body2: { accountAlias: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteAccountAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteAccountAlias({ body2: { accountAlias: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteAccountAliasRequest](src/models/action-delete-account-alias-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteAccountAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteAccountAliasError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteAccountAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteAccountAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAttributeMapping(request: Operations.DeleteAttributeMappingRequest, options?: RequestOptions): ApiPromise&lt;DeleteAttributeMappingResponse, Operations.DeleteAttributeMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an entry from the attribute mapping rules enforced by a given profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteAttributeMapping({
    profileId: "some example string",
    certificateField: "some example string",
  });
  // TODO: Handle 'response' of type DeleteAttributeMappingResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteAttributeMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteAttributeMapping({ profileId: "some example string", certificateField: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAttributeMappingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |
| <code>certificateField</code> | <code>string</code> | Fields (x509Subject, x509Issuer and x509SAN) within X.509 certificates. |
| <code>specifiers?</code> | <code>string[]</code> | A list of specifiers of a certificate field; for example, CN, OU, UID from a Subject. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteAttributeMapping(request)`

- **OnSuccess**: <code>[DeleteAttributeMappingResponse](src/models/delete-attribute-mapping-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteAttributeMappingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteAttributeMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAttributeMappingResponse, Operations.DeleteAttributeMappingError&gt;</code>, with `result.value` of type <code>[DeleteAttributeMappingResponse](src/models/delete-attribute-mapping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRolePermissionsBoundary(request: Operations.DeleteRolePermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteRolePermissionsBoundaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the permissions boundary for the specified IAM role. You cannot set the boundary for a service-linked role. Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteRolePermissionsBoundary({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteRolePermissionsBoundaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteRolePermissionsBoundary({ body2: { roleName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteRolePermissionsBoundaryRequest](src/models/action-delete-role-permissions-boundary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteRolePermissionsBoundary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteRolePermissionsBoundaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteRolePermissionsBoundary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteRolePermissionsBoundaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteServiceLinkedRole(request: Operations.DeleteServiceLinkedRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteServiceLinkedRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a service-linked role deletion request and returns a DeletionTaskId, which you can use to check the status of the deletion. Before you call this operation, confirm that the role has no active sessions and that any resources used by the role in the linked service are deleted. If you call this operation more than once for the same service-linked role and an earlier deletion task is not complete, then the DeletionTaskId of the earlier request is returned. If you submit a deletion request for a service-linked role whose linked service is still accessing a resource, then the deletion task fails. If it fails, the GetServiceLinkedRoleDeletionStatus operation returns the reason for the failure, usually including the resources that must be deleted. To delete the service-linked role, you must first remove those resources from the linked service and then submit the deletion request again. Resources are specific to the service that is linked to the role. For more information about removing resources from a service, see the Amazon Web Services documentation for your service. For more information about service-linked roles, see Roles terms and concepts: Amazon Web Services service-linked

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteServiceLinkedRole({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteServiceLinkedRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteServiceLinkedRole({ body2: { roleName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteServiceLinkedRoleRequest](src/models/action-delete-service-linked-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteServiceLinkedRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteServiceLinkedRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteServiceLinkedRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteServiceLinkedRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPermissionsBoundary(request: Operations.DeleteUserPermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteUserPermissionsBoundaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the permissions boundary for the specified IAM user. Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteUserPermissionsBoundary({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteUserPermissionsBoundaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteUserPermissionsBoundary({ body2: { userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteUserPermissionsBoundaryRequest](src/models/action-delete-user-permissions-boundary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteUserPermissionsBoundary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteUserPermissionsBoundaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteUserPermissionsBoundary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteUserPermissionsBoundaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableOrganizationsRootCredentialsManagement(request: Operations.DisableOrganizationsRootCredentialsManagementRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisableOrganizationsRootCredentialsManagementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the management of privileged root user credentials across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer manage root user credentials for member accounts in your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disableOrganizationsRootCredentialsManagement({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisableOrganizationsRootCredentialsManagementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disableOrganizationsRootCredentialsManagement({ body2: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDisableOrganizationsRootCredentialsManagementRequest](src/models/action-disable-organizations-root-credentials-management-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disableOrganizationsRootCredentialsManagement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisableOrganizationsRootCredentialsManagementError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disableOrganizationsRootCredentialsManagement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisableOrganizationsRootCredentialsManagementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableOrganizationsRootSessions(request: Operations.DisableOrganizationsRootSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisableOrganizationsRootSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables root user sessions for privileged tasks across member accounts in your organization. When you disable this feature, the management account and the delegated administrator for IAM can no longer perform privileged tasks on member accounts in your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disableOrganizationsRootSessions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisableOrganizationsRootSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disableOrganizationsRootSessions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDisableOrganizationsRootSessionsRequest](src/models/action-disable-organizations-root-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disableOrganizationsRootSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisableOrganizationsRootSessionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disableOrganizationsRootSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisableOrganizationsRootSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableOutboundWebIdentityFederation(request: Operations.DisableOutboundWebIdentityFederationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisableOutboundWebIdentityFederationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the outbound identity federation feature for your Amazon Web Services account. When disabled, IAM principals in the account cannot use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for authentication with external services. This operation does not affect tokens that were issued before the feature was disabled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disableOutboundWebIdentityFederation({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisableOutboundWebIdentityFederationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disableOutboundWebIdentityFederation({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDisableOutboundWebIdentityFederationRequest](src/models/action-disable-outbound-web-identity-federation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disableOutboundWebIdentityFederation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisableOutboundWebIdentityFederationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disableOutboundWebIdentityFederation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisableOutboundWebIdentityFederationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableOrganizationsRootCredentialsManagement(request: Operations.EnableOrganizationsRootCredentialsManagementRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnableOrganizationsRootCredentialsManagementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the management of privileged root user credentials across member accounts in your organization. When you enable root credentials management for centralized root access, the management account and the delegated administrator for IAM can manage root user credentials for member accounts in your organization. Before you enable centralized root access, you must have an account configured with the following settings: You must manage your Amazon Web Services accounts in Organizations. Enable trusted access for Identity and Access Management in Organizations. For details, see IAM and Organizations in the Organizations User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enableOrganizationsRootCredentialsManagement({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnableOrganizationsRootCredentialsManagementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .enableOrganizationsRootCredentialsManagement({ body2: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionEnableOrganizationsRootCredentialsManagementRequest](src/models/action-enable-organizations-root-credentials-management-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enableOrganizationsRootCredentialsManagement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnableOrganizationsRootCredentialsManagementError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enableOrganizationsRootCredentialsManagement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnableOrganizationsRootCredentialsManagementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableOrganizationsRootSessions(request: Operations.EnableOrganizationsRootSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnableOrganizationsRootSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows the management account or delegated administrator to perform privileged tasks on member accounts in your organization. For more information, see Centrally manage root access for member accounts in the Identity and Access Management User Guide. Before you enable this feature, you must have an account configured with the following settings: You must manage your Amazon Web Services accounts in Organizations. Enable trusted access for Identity and Access Management in Organizations. For details, see IAM and Organizations in the Organizations User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enableOrganizationsRootSessions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnableOrganizationsRootSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.enableOrganizationsRootSessions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionEnableOrganizationsRootSessionsRequest](src/models/action-enable-organizations-root-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enableOrganizationsRootSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnableOrganizationsRootSessionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enableOrganizationsRootSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnableOrganizationsRootSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableOutboundWebIdentityFederation(request: Operations.EnableOutboundWebIdentityFederationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnableOutboundWebIdentityFederationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the outbound identity federation feature for your Amazon Web Services account. When enabled, IAM principals in your account can use the GetWebIdentityToken API to obtain JSON Web Tokens (JWTs) for secure authentication with external services. This operation also generates a unique issuer URL for your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enableOutboundWebIdentityFederation({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnableOutboundWebIdentityFederationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.enableOutboundWebIdentityFederation({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionEnableOutboundWebIdentityFederationRequest](src/models/action-enable-outbound-web-identity-federation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enableOutboundWebIdentityFederation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnableOutboundWebIdentityFederationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enableOutboundWebIdentityFederation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnableOutboundWebIdentityFederationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateCredentialReport(request: Operations.GenerateCredentialReportRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateCredentialReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateCredentialReport({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateCredentialReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.generateCredentialReport({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGenerateCredentialReportRequest](src/models/action-generate-credential-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateCredentialReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateCredentialReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateCredentialReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateCredentialReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateOrganizationsAccessReport(request: Operations.GenerateOrganizationsAccessReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GenerateOrganizationsAccessReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a report for service last accessed data for Organizations. You can generate a report for any entities (organization root, organizational unit, or account) or policies in your organization. To call this operation, you must be signed in using your Organizations management account credentials. You can use your long-term IAM user or root user credentials, or temporary credentials from assuming an IAM role. SCPs must be enabled for your organization root. You must have the required IAM and Organizations permissions. For more information, see Refining permissions using service last accessed data in the IAM User Guide. You can generate a service last accessed data report for entities by specifying only the entity's path. This data includes a list of services that are allowed by any service control policies (SCPs) that apply to the entity. You can generate a service last accessed data report for a policy by specifying an entity's path and an optional Organizations policy ID. This data includes a list of services that are allowed by the specified SCP. For each service in both report types, the data includes the most recent account activity that the policy allows to account princip

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.generateOrganizationsAccessReport({ body2: { entityPath: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateOrganizationsAccessReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .generateOrganizationsAccessReport({ body2: { entityPath: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGenerateOrganizationsAccessReportRequest](src/models/action-generate-organizations-access-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateOrganizationsAccessReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GenerateOrganizationsAccessReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateOrganizationsAccessReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GenerateOrganizationsAccessReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessKeyInfo(request: Operations.GetAccessKeyInfoRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the account identifier for the specified access key ID. Access keys consist of two parts: an access key ID (for example, AKIAIOSFODNN7EXAMPLE) and a secret access key (for example, wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY). For more information about access keys, see Managing Access Keys for IAM Users in the IAM User Guide. When you pass an access key ID to this operation, it returns the ID of the Amazon Web Services account to which the keys belong. Access key IDs beginning with AKIA are long-term credentials for an IAM user or the Amazon Web Services account root user. Access key IDs beginning with ASIA are temporary credentials that are created using STS operations. If the account in the response belongs to you, you can sign in as the root user and review your root user access keys. Then, you can pull a credentials report to learn which IAM user owns the keys. To learn who requested the temporary credentials for an ASIA access key, view the STS events in your CloudTrail logs in the IAM User Guide. This operation does not indicate the state of the access key. The key might be active, inactive, or deleted. Active keys might not have permissions to perform an operation. Pro

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccessKeyInfo({ body2: { accessKeyId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccessKeyInfo({ body2: { accessKeyId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetAccessKeyInfoRequest](src/models/action-get-access-key-info-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccessKeyInfo(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.getAccessKeyInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessKeyLastUsed(request: Operations.GetAccessKeyLastUsedRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccessKeyLastUsed({ body2: { accessKeyId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccessKeyLastUsed({ body2: { accessKeyId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetAccessKeyLastUsedRequest](src/models/action-get-access-key-last-used-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccessKeyLastUsed(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.getAccessKeyLastUsed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountAuthorizationDetails(request: Operations.GetAccountAuthorizationDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountAuthorizationDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about all IAM users, groups, roles, and policies in your Amazon Web Services account, including their relationships to one another. Use this operation to obtain a snapshot of the configuration of IAM permissions (users, groups, roles, and policies) in your account. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding automatically. You can optionally filter the results using the Filter parameter. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountAuthorizationDetails({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountAuthorizationDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getAccountAuthorizationDetails({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetAccountAuthorizationDetailsRequest](src/models/action-get-account-authorization-details-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountAuthorizationDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountAuthorizationDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountAuthorizationDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountAuthorizationDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountProperties(request: Operations.GetAccountPropertiesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountPropertiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. The service returns properties as key-value pairs in Namespace/PropertyName format. Each namespace groups related configuration settings. Use PutAccountProperties to modify these properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountProperties({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountPropertiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getAccountProperties({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetAccountPropertiesRequest](src/models/action-get-account-properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountProperties(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountPropertiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountProperties(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountPropertiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountSummary(request: Operations.GetAccountSummaryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about IAM entity usage and IAM quotas in the Amazon Web Services account. For information about IAM quotas, see IAM and STS quotas in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountSummary({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getAccountSummary({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetAccountSummaryRequest](src/models/action-get-account-summary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCallerIdentity(request: Operations.GetCallerIdentityRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about the IAM user or role whose credentials are used to call the operation. No permissions are required to perform this operation. If an administrator attaches a policy to your identity that explicitly denies access to the sts:GetCallerIdentity action, you can still perform this operation. Permissions are not required because the same information is returned when access is denied. To view an example response, see I Am Not Authorized to Perform: iam:DeleteVirtualMFADevice in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCallerIdentity({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getCallerIdentity({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetCallerIdentityRequest](src/models/action-get-caller-identity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCallerIdentity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.getCallerIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContextKeysForCustomPolicy(request: Operations.GetContextKeysForCustomPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetContextKeysForCustomPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of all of the context keys referenced in the input policies. The policies are supplied as a list of one or more strings. To get the context keys from policies associated with an IAM user, group, or role, use GetContextKeysForPrincipalPolicy. Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value specified in an IAM policy. Use GetContextKeysForCustomPolicy to understand what key names and values you must supply when you call SimulateCustomPolicy. Note that all parameters are shown in unencoded form here for clarity but must be URL encoded to be included as a part of a real HTML request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getContextKeysForCustomPolicy({
    body2: { policyInputList: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetContextKeysForCustomPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getContextKeysForCustomPolicy({ body2: { policyInputList: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetContextKeysForCustomPolicyRequest](src/models/action-get-context-keys-for-custom-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getContextKeysForCustomPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetContextKeysForCustomPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getContextKeysForCustomPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetContextKeysForCustomPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContextKeysForPrincipalPolicy(request: Operations.GetContextKeysForPrincipalPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetContextKeysForPrincipalPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of all of the context keys referenced in all the IAM policies that are attached to the specified IAM entity. The entity can be an IAM user, group, or role. If you specify a user, then the request also includes all of the policies attached to groups that the user is a member of. You can optionally include a list of one or more additional policies, specified as strings. If you want to include only a list of policies by string, use GetContextKeysForCustomPolicy instead. Note: This operation discloses information about the permissions granted to other users. If you do not want users to see other user's permissions, then consider allowing them to use GetContextKeysForCustomPolicy instead. Context keys are variables maintained by Amazon Web Services and its services that provide details about the context of an API query request. Context keys can be evaluated by testing against a value in an IAM policy. Use GetContextKeysForPrincipalPolicy to understand what key names and values you must supply when you call SimulatePrincipalPolicy. This operation doesn't return context keys referenced by service control policies (SCPs). Only context keys referenced by the identity-based polic

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getContextKeysForPrincipalPolicy({
    body2: { policySourceArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetContextKeysForPrincipalPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getContextKeysForPrincipalPolicy({ body2: { policySourceArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetContextKeysForPrincipalPolicyRequest](src/models/action-get-context-keys-for-principal-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getContextKeysForPrincipalPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetContextKeysForPrincipalPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getContextKeysForPrincipalPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetContextKeysForPrincipalPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredentialReport(request: Operations.GetCredentialReportRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCredentialReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see Getting credential reports in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCredentialReport({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCredentialReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getCredentialReport({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetCredentialReportRequest](src/models/action-get-credential-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCredentialReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCredentialReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCredentialReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCredentialReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDelegatedAccessToken(request: Operations.GetDelegatedAccessTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetDelegatedAccessTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exchanges a trade-in token for temporary Amazon Web Services credentials with the permissions associated with the assumed principal. This operation allows you to obtain credentials for a specific principal based on a trade-in token, enabling delegation of access to Amazon Web Services resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getDelegatedAccessToken({ body2: { tradeInToken: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDelegatedAccessTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDelegatedAccessToken({ body2: { tradeInToken: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetDelegatedAccessTokenRequest](src/models/action-get-delegated-access-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDelegatedAccessToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetDelegatedAccessTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDelegatedAccessToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetDelegatedAccessTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFederationToken(request: Operations.GetFederationTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetFederationTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of temporary security credentials (consisting of an access key ID, a secret access key, and a security token) for a user. A typical use is in a proxy application that gets temporary security credentials on behalf of distributed applications inside a corporate network. You must call the GetFederationToken operation using the long-term security credentials of an IAM user. As a result, this call is appropriate in contexts where those credentials can be safeguarded, usually in a server-based application. For a comparison of GetFederationToken with the other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. Although it is possible to call GetFederationToken using the security credentials of an Amazon Web Services account root user rather than an IAM user that you create for the purpose of a proxy application, we do not recommend it. For more information, see Safeguard your root user credentials and don't use them for everyday tasks in the IAM User Guide. You can create a mobile-based or browser-based app that can authenticate users using a web identity provider like Login with

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getFederationToken({ body2: { name: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetFederationTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getFederationToken({ body2: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetFederationTokenRequest](src/models/action-get-federation-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getFederationToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetFederationTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getFederationToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetFederationTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHumanReadableSummary(request: Operations.GetHumanReadableSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetHumanReadableSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a human readable summary for a given entity. At this time, the only supported entity type is delegation-request This method uses a Large Language Model (LLM) to generate the summary. If a delegation request has no owner or owner account, GetHumanReadableSummary for that delegation request can be called by any account. If the owner account is assigned but there is no owner id, only identities within that owner account can call GetHumanReadableSummary for the delegation request to retrieve a summary of that request. Once the delegation request is fully owned, the owner of the request gets a default permission to get that delegation request. For more details, read default permissions granted to delegation requests. These rules are identical to GetDelegationRequest API behavior, such that a party who has permissions to call GetDelegationRequest for a given delegation request will always be able to retrieve the human readable summary for that request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getHumanReadableSummary({ body2: { entityArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetHumanReadableSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getHumanReadableSummary({ body2: { entityArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetHumanReadableSummaryRequest](src/models/action-get-human-readable-summary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getHumanReadableSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetHumanReadableSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getHumanReadableSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetHumanReadableSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrganizationsAccessReport(request: Operations.GetOrganizationsAccessReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOrganizationsAccessReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the service last accessed data report for Organizations that was previously generated using the GenerateOrganizationsAccessReport operation. This operation retrieves the status of your report job and the report contents. Depending on the parameters that you passed when you generated the report, the data returned could include different information. For details, see GenerateOrganizationsAccessReport. To call this operation, you must be signed in to the management account in your organization. SCPs must be enabled for your organization root. You must have permissions to perform this operation. For more information, see Refining permissions using service last accessed data in the IAM User Guide. For each service that principals in an account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, it returns the reason that it failed. By default, the list is sorted by service namespace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOrganizationsAccessReport({ body2: { jobId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOrganizationsAccessReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOrganizationsAccessReport({ body2: { jobId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetOrganizationsAccessReportRequest](src/models/action-get-organizations-access-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOrganizationsAccessReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOrganizationsAccessReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOrganizationsAccessReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOrganizationsAccessReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOutboundWebIdentityFederationInfo(request: Operations.GetOutboundWebIdentityFederationInfoRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOutboundWebIdentityFederationInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration information for the outbound identity federation feature in your Amazon Web Services account. The response includes the unique issuer URL for your Amazon Web Services account and the current enabled/disabled status of the feature. Use this operation to obtain the issuer URL that you need to configure trust relationships with external services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOutboundWebIdentityFederationInfo({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOutboundWebIdentityFederationInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getOutboundWebIdentityFederationInfo({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetOutboundWebIdentityFederationInfoRequest](src/models/action-get-outbound-web-identity-federation-info-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOutboundWebIdentityFederationInfo(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOutboundWebIdentityFederationInfoError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOutboundWebIdentityFederationInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOutboundWebIdentityFederationInfoError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoleTemplateVersion(request: Operations.GetRoleTemplateVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRoleTemplateVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a version of the specified role template. Role templates define a reusable configuration—including role name and path patterns, trust policy, inline and managed policies, permissions boundary, tags, and maximum session duration—that you use to create IAM roles with AcquireRole. If you do not specify a minor version, the service returns the template's default minor version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRoleTemplateVersion({ body2: { templateArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRoleTemplateVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRoleTemplateVersion({ body2: { templateArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetRoleTemplateVersionRequest](src/models/action-get-role-template-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRoleTemplateVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRoleTemplateVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRoleTemplateVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRoleTemplateVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceLinkedRoleDeletionStatus(request: Operations.GetServiceLinkedRoleDeletionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetServiceLinkedRoleDeletionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of your service-linked role deletion. After you use DeleteServiceLinkedRole to submit a service-linked role for deletion, you can use the DeletionTaskId parameter in GetServiceLinkedRoleDeletionStatus to check the status of the deletion. If the deletion fails, this operation returns the reason that it failed, if that information is returned by the service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getServiceLinkedRoleDeletionStatus({
    body2: { deletionTaskId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetServiceLinkedRoleDeletionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getServiceLinkedRoleDeletionStatus({ body2: { deletionTaskId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetServiceLinkedRoleDeletionStatusRequest](src/models/action-get-service-linked-role-deletion-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getServiceLinkedRoleDeletionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetServiceLinkedRoleDeletionStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getServiceLinkedRoleDeletionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetServiceLinkedRoleDeletionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionToken(request: Operations.GetSessionTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSessionTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of temporary credentials for an Amazon Web Services account or IAM user. The credentials consist of an access key ID, a secret access key, and a security token. Typically, you use GetSessionToken if you want to use MFA to protect programmatic calls to specific Amazon Web Services API operations like Amazon EC2 StopInstances. MFA-enabled IAM users must call GetSessionToken and submit an MFA code that is associated with their MFA device. Using the temporary security credentials that the call returns, IAM users can then make programmatic calls to API operations that require MFA authentication. An incorrect MFA code causes the API to return an access denied error. For a comparison of GetSessionToken with the other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. No permissions are required for users to perform this operation. The purpose of the sts:GetSessionToken operation is to authenticate the user using MFA. You cannot use policies to control authentication operations. For more information, see Permissions for GetSessionToken in the IAM User Guide. Session Duration The G

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSessionToken({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getSessionToken({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetSessionTokenRequest](src/models/action-get-session-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSessionTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSessionTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubject(request: Operations.GetSubjectRequest, options?: RequestOptions): ApiPromise&lt;SubjectDetailResponse, Operations.GetSubjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a subject, which associates a certificate identity with authentication attempts. The subject stores auditing information such as the status of the last authentication attempt, the certificate data used in the attempt, and the last time the associated identity attempted authentication. Required permissions: rolesanywhere:GetSubject.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSubject({ subjectId: "some example string" });
  // TODO: Handle 'response' of type SubjectDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSubjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getSubject({ subjectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubjectDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subjectId</code> | <code>string</code> | The unique identifier of the subject. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSubject(request)`

- **OnSuccess**: <code>[SubjectDetailResponse](src/models/subject-detail-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSubjectError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSubject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubjectDetailResponse, Operations.GetSubjectError&gt;</code>, with `result.value` of type <code>[SubjectDetailResponse](src/models/subject-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebIdentityToken(request: Operations.GetWebIdentityTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetWebIdentityTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a signed JSON Web Token (JWT) that represents the calling Amazon Web Services identity. The returned JWT can be used to authenticate with external services that support OIDC discovery. The token is signed by Amazon Web Services STS and can be publicly verified using the verification keys published at the issuer's JWKS endpoint. The GetWebIdentityToken API is not available on the STS Global endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getWebIdentityToken({
    body2: { audience: ["some example string"], signingAlgorithm: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetWebIdentityTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getWebIdentityToken({
    body2: { audience: ["some example string"], signingAlgorithm: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetWebIdentityTokenRequest](src/models/action-get-web-identity-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getWebIdentityToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetWebIdentityTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getWebIdentityToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetWebIdentityTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importCrl2(request?: Operations.ImportCrl2Request, options?: RequestOptions): ApiPromise&lt;CrlDetailResponse, Operations.ImportCrl2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Imports the certificate revocation list (CRL). A CRL is a list of certificates that have been revoked by the issuing certificate Authority (CA).In order to be properly imported, a CRL must be in PEM format. IAM Roles Anywhere validates against the CRL before issuing credentials. Required permissions: rolesanywhere:ImportCrl.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.importCrl2();
  // TODO: Handle 'response' of type CrlDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ImportCrl2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.importCrl2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CrlDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CrlsRequest](src/models/crls-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.importCrl2(request)`

- **OnSuccess**: <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: throws <code>[Operations.ImportCrl2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.importCrl2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CrlDetailResponse, Operations.ImportCrl2Error&gt;</code>, with `result.value` of type <code>[CrlDetailResponse](src/models/crl-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountAliases(request: Operations.ListAccountAliasesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAccountAliasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the account alias associated with the Amazon Web Services account (Note: you can have only one). For information about using an Amazon Web Services account alias, see Creating, deleting, and listing an Amazon Web Services account alias in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAccountAliases({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountAliasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAccountAliases({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListAccountAliasesRequest](src/models/action-list-account-aliases-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccountAliases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAccountAliasesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccountAliases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAccountAliasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachedGroupPolicies(request: Operations.ListAttachedGroupPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAttachedGroupPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all managed policies that are attached to the specified IAM group. An IAM group can also have inline policies embedded with it. To list the inline policies for a group, use ListGroupPolicies. For information about policies, see Managed policies and inline policies in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. You can use the PathPrefix parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified group (or none that match the specified path prefix), the operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAttachedGroupPolicies({ body2: { groupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachedGroupPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAttachedGroupPolicies({ body2: { groupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListAttachedGroupPoliciesRequest](src/models/action-list-attached-group-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachedGroupPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAttachedGroupPoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachedGroupPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAttachedGroupPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachedRolePolicies(request: Operations.ListAttachedRolePoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAttachedRolePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all managed policies that are attached to the specified IAM role. An IAM role can also have inline policies embedded with it. To list the inline policies for a role, use ListRolePolicies. For information about policies, see Managed policies and inline policies in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. You can use the PathPrefix parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified role (or none that match the specified path prefix), the operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAttachedRolePolicies({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachedRolePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAttachedRolePolicies({ body2: { roleName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListAttachedRolePoliciesRequest](src/models/action-list-attached-role-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachedRolePolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAttachedRolePoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachedRolePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAttachedRolePoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachedUserPolicies(request: Operations.ListAttachedUserPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAttachedUserPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all managed policies that are attached to the specified IAM user. An IAM user can also have inline policies embedded with it. To list the inline policies for a user, use ListUserPolicies. For information about policies, see Managed policies and inline policies in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. You can use the PathPrefix parameter to limit the list of policies to only those matching the specified path prefix. If there are no policies attached to the specified group (or none that match the specified path prefix), the operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAttachedUserPolicies({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachedUserPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAttachedUserPolicies({ body2: { userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListAttachedUserPoliciesRequest](src/models/action-list-attached-user-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachedUserPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAttachedUserPoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachedUserPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAttachedUserPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCrls2(request?: Operations.ListCrls2Request, options?: RequestOptions): ApiPromise&lt;ListCrlsResponse, Operations.ListCrls2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all certificate revocation lists (CRL) in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListCrls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCrls2();
  // TODO: Handle 'response' of type ListCrlsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCrls2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listCrls2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCrlsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCrls2(request)`

- **OnSuccess**: <code>[ListCrlsResponse](src/models/list-crls-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCrls2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCrls2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCrlsResponse, Operations.ListCrls2Error&gt;</code>, with `result.value` of type <code>[ListCrlsResponse](src/models/list-crls-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEntitiesForPolicy(request: Operations.ListEntitiesForPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEntitiesForPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all IAM users, groups, and roles that the specified managed policy is attached to. You can use the optional EntityFilter parameter to limit the results to a particular type of entity (users, groups, or roles). For example, to list only the roles that are attached to the specified policy, set EntityFilter to Role. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEntitiesForPolicy({ body2: { policyArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEntitiesForPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEntitiesForPolicy({ body2: { policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListEntitiesForPolicyRequest](src/models/action-list-entities-for-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEntitiesForPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEntitiesForPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEntitiesForPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEntitiesForPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceProfileTags(request: Operations.ListInstanceProfileTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListInstanceProfileTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified IAM instance profile. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listInstanceProfileTags({ body2: { instanceProfileName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInstanceProfileTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listInstanceProfileTags({ body2: { instanceProfileName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListInstanceProfileTagsRequest](src/models/action-list-instance-profile-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInstanceProfileTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListInstanceProfileTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInstanceProfileTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListInstanceProfileTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMfaDeviceTags(request: Operations.ListMfaDeviceTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListMfaDeviceTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listMfaDeviceTags({ body2: { serialNumber: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListMfaDeviceTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listMfaDeviceTags({ body2: { serialNumber: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListMfaDeviceTagsRequest](src/models/action-list-mfa-device-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listMfaDeviceTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListMfaDeviceTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listMfaDeviceTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListMfaDeviceTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOpenIdConnectProviderTags(request: Operations.ListOpenIdConnectProviderTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListOpenIdConnectProviderTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified OpenID Connect (OIDC)-compatible identity provider. The returned list of tags is sorted by tag key. For more information, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listOpenIdConnectProviderTags({
    body2: { openIdConnectProviderArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListOpenIdConnectProviderTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listOpenIdConnectProviderTags({ body2: { openIdConnectProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListOpenIdConnectProviderTagsRequest](src/models/action-list-open-id-connect-provider-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listOpenIdConnectProviderTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListOpenIdConnectProviderTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listOpenIdConnectProviderTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListOpenIdConnectProviderTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOrganizationsFeatures(request: Operations.ListOrganizationsFeaturesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListOrganizationsFeaturesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the centralized root access features enabled for your organization. For more information, see Centrally manage root access for member accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listOrganizationsFeatures({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListOrganizationsFeaturesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listOrganizationsFeatures({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListOrganizationsFeaturesRequest](src/models/action-list-organizations-features-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listOrganizationsFeatures(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListOrganizationsFeaturesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listOrganizationsFeatures(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListOrganizationsFeaturesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPoliciesGrantingServiceAccess(request: Operations.ListPoliciesGrantingServiceAccessRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPoliciesGrantingServiceAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of policies that the IAM identity (user, group, or role) can use to access each specified service. This operation does not use other policy types when determining whether a resource could access a service. These other policy types include resource-based policies, access control lists, Organizations policies, IAM permissions boundaries, and STS assume role policies. It only applies permissions policy logic. For more about the evaluation of policy types, see Evaluating policies in the IAM User Guide. The list of policies returned by the operation depends on the ARN of the identity that you provide. User – The list of policies includes the managed and inline policies that are attached to the user directly. The list also includes any additional managed and inline policies that are attached to the group to which the user belongs. Group – The list of policies includes only the managed and inline policies that are attached to the group directly. Policies that are attached to the group’s user are not included. Role – The list of policies includes only the managed and inline policies that are attached to the role. For each managed policy, this operation returns the ARN and 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPoliciesGrantingServiceAccess({
    body2: { arn: "some example string", serviceNamespaces: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPoliciesGrantingServiceAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPoliciesGrantingServiceAccess({
    body2: { arn: "some example string", serviceNamespaces: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListPoliciesGrantingServiceAccessRequest](src/models/action-list-policies-granting-service-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPoliciesGrantingServiceAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPoliciesGrantingServiceAccessError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPoliciesGrantingServiceAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPoliciesGrantingServiceAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicyTags(request: Operations.ListPolicyTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPolicyTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified IAM customer managed policy. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPolicyTags({ body2: { policyArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPolicyTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPolicyTags({ body2: { policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListPolicyTagsRequest](src/models/action-list-policy-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPolicyTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPolicyTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPolicyTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPolicyTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfiles(request?: Operations.ListProfilesRequest, options?: RequestOptions): ApiPromise&lt;ListProfilesResponse, Operations.ListProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all profiles in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListProfiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listProfiles();
  // TODO: Handle 'response' of type ListProfilesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listProfiles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProfilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listProfiles(request)`

- **OnSuccess**: <code>[ListProfilesResponse](src/models/list-profiles-response.ts)</code>
- **OnError**: throws <code>[Operations.ListProfilesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProfilesResponse, Operations.ListProfilesError&gt;</code>, with `result.value` of type <code>[ListProfilesResponse](src/models/list-profiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRoleTags(request: Operations.ListRoleTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRoleTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified role. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRoleTags({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRoleTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRoleTags({ body2: { roleName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListRoleTagsRequest](src/models/action-list-role-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRoleTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRoleTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRoleTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRoleTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSamlProviderTags(request: Operations.ListSamlProviderTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListSamlProviderTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified Security Assertion Markup Language (SAML) identity provider. The returned list of tags is sorted by tag key. For more information, see About SAML 2.0-based federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listSamlProviderTags({ body2: { samlProviderArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSamlProviderTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listSamlProviderTags({ body2: { samlProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListSamlProviderTagsRequest](src/models/action-list-saml-provider-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSamlProviderTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListSamlProviderTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSamlProviderTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListSamlProviderTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServerCertificateTags(request: Operations.ListServerCertificateTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListServerCertificateTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide. For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don't use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, Working with server certificates in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listServerCertificateTags({
    body2: { serverCertificateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListServerCertificateTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listServerCertificateTags({ body2: { serverCertificateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListServerCertificateTagsRequest](src/models/action-list-server-certificate-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listServerCertificateTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListServerCertificateTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listServerCertificateTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListServerCertificateTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubjects(request?: Operations.ListSubjectsRequest, options?: RequestOptions): ApiPromise&lt;ListSubjectsResponse, Operations.ListSubjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the subjects in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListSubjects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listSubjects();
  // TODO: Handle 'response' of type ListSubjectsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSubjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listSubjects().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubjectsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSubjects(request)`

- **OnSuccess**: <code>[ListSubjectsResponse](src/models/list-subjects-response.ts)</code>
- **OnError**: throws <code>[Operations.ListSubjectsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSubjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubjectsResponse, Operations.ListSubjectsError&gt;</code>, with `result.value` of type <code>[ListSubjectsResponse](src/models/list-subjects-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags attached to the resource. Required permissions: rolesanywhere:ListTagsForResource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTrustAnchors(request?: Operations.ListTrustAnchorsRequest, options?: RequestOptions): ApiPromise&lt;ListTrustAnchorsResponse, Operations.ListTrustAnchorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the trust anchors in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListTrustAnchors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listTrustAnchors();
  // TODO: Handle 'response' of type ListTrustAnchorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTrustAnchorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listTrustAnchors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTrustAnchorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTrustAnchors(request)`

- **OnSuccess**: <code>[ListTrustAnchorsResponse](src/models/list-trust-anchors-response.ts)</code>
- **OnError**: throws <code>[Operations.ListTrustAnchorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTrustAnchors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTrustAnchorsResponse, Operations.ListTrustAnchorsError&gt;</code>, with `result.value` of type <code>[ListTrustAnchorsResponse](src/models/list-trust-anchors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserTags(request: Operations.ListUserTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListUserTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified IAM user. The returned list of tags is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listUserTags({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListUserTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listUserTags({ body2: { userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListUserTagsRequest](src/models/action-list-user-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listUserTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListUserTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listUserTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListUserTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountProperties(request: Operations.PutAccountPropertiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutAccountPropertiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets account-level properties for the caller's Amazon Web Services account. Account properties are configuration settings that control account-wide IAM features such as Role Manager. Specify properties as key-value pairs in Namespace/PropertyName format. All properties in a single request must belong to the same namespace. Use GetAccountProperties to view the current properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putAccountProperties({ body2: { properties: { key: "some example string" } } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAccountPropertiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putAccountProperties({ body2: { properties: { key: "some example string" } } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPutAccountPropertiesRequest](src/models/action-put-account-properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAccountProperties(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutAccountPropertiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAccountProperties(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutAccountPropertiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAttributeMapping(request: Operations.PutAttributeMappingRequest, options?: RequestOptions): ApiPromise&lt;PutAttributeMappingResponse, Operations.PutAttributeMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Put an entry in the attribute mapping rules that will be enforced by a given profile. A mapping specifies a certificate field and one or more specifiers that have contextual meanings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putAttributeMapping({
    profileId: "some example string",
    body: { certificateField: "x509Subject", mappingRules: [{ specifier: "CN" }] },
  });
  // TODO: Handle 'response' of type PutAttributeMappingResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAttributeMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putAttributeMapping({
    profileId: "some example string",
    body: { certificateField: "x509Subject", mappingRules: [{ specifier: "CN" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutAttributeMappingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |
| <code>body?</code> | <code>[ProfilesMappingsRequest](src/models/profiles-mappings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAttributeMapping(request)`

- **OnSuccess**: <code>[PutAttributeMappingResponse](src/models/put-attribute-mapping-response.ts)</code>
- **OnError**: throws <code>[Operations.PutAttributeMappingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAttributeMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutAttributeMappingResponse, Operations.PutAttributeMappingError&gt;</code>, with `result.value` of type <code>[PutAttributeMappingResponse](src/models/put-attribute-mapping-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putNotificationSettings(request?: Operations.PutNotificationSettingsRequest, options?: RequestOptions): ApiPromise&lt;PutNotificationSettingsResponse, Operations.PutNotificationSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a list of notification settings to a trust anchor. A notification setting includes information such as event name, threshold, status of the notification setting, and the channel to notify. Required permissions: rolesanywhere:PutNotificationSettings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putNotificationSettings({
    body: {
      trustAnchorId: "c2505e61-2fc1-4a18-9fcf-94e18a22928b",
      notificationSettings: [{ enabled: true, event: "END_ENTITY_CERTIFICATE_EXPIRY", threshold: 10 }],
    },
  });
  // TODO: Handle 'response' of type PutNotificationSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutNotificationSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putNotificationSettings({
    body: {
      trustAnchorId: "c2505e61-2fc1-4a18-9fcf-94e18a22928b",
      notificationSettings: [{ enabled: true, event: "END_ENTITY_CERTIFICATE_EXPIRY", threshold: 10 }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutNotificationSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutNotificationsSettingsRequest](src/models/put-notifications-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putNotificationSettings(request)`

- **OnSuccess**: <code>[PutNotificationSettingsResponse](src/models/put-notification-settings-response.ts)</code>
- **OnError**: throws <code>[Operations.PutNotificationSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putNotificationSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutNotificationSettingsResponse, Operations.PutNotificationSettingsError&gt;</code>, with `result.value` of type <code>[PutNotificationSettingsResponse](src/models/put-notification-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRolePermissionsBoundary(request: Operations.PutRolePermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutRolePermissionsBoundaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates the policy that is specified as the IAM role's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a role. Use the boundary to control the maximum permissions that the role can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the role. You cannot set the boundary for a service-linked role. Policies used as permissions boundaries do not provide permissions. You must also attach a permissions policy to the role. To learn how the effective permissions for a role are evaluated, see IAM JSON policy evaluation logic in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putRolePermissionsBoundary({
    body2: { roleName: "some example string", permissionsBoundary: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutRolePermissionsBoundaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putRolePermissionsBoundary({
    body2: { roleName: "some example string", permissionsBoundary: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPutRolePermissionsBoundaryRequest](src/models/action-put-role-permissions-boundary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putRolePermissionsBoundary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutRolePermissionsBoundaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putRolePermissionsBoundary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutRolePermissionsBoundaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putUserPermissionsBoundary(request: Operations.PutUserPermissionsBoundaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutUserPermissionsBoundaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates the policy that is specified as the IAM user's permissions boundary. You can use an Amazon Web Services managed policy or a customer managed policy to set the boundary for a user. Use the boundary to control the maximum permissions that the user can have. Setting a permissions boundary is an advanced feature that can affect the permissions for the user. Policies that are used as permissions boundaries do not provide permissions. You must also attach a permissions policy to the user. To learn how the effective permissions for a user are evaluated, see IAM JSON policy evaluation logic in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putUserPermissionsBoundary({
    body2: { userName: "some example string", permissionsBoundary: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutUserPermissionsBoundaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putUserPermissionsBoundary({
    body2: { userName: "some example string", permissionsBoundary: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPutUserPermissionsBoundaryRequest](src/models/action-put-user-permissions-boundary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putUserPermissionsBoundary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutUserPermissionsBoundaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putUserPermissionsBoundary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutUserPermissionsBoundaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeClientIdFromOpenIdConnectProvider(request: Operations.RemoveClientIdFromOpenIdConnectProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveClientIdFromOpenIdConnectProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified client ID (also known as audience) from the list of client IDs registered for the specified IAM OpenID Connect (OIDC) provider resource object. This operation is idempotent; it does not fail or return an error if you try to remove a client ID that does not exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeClientIdFromOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string", clientId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveClientIdFromOpenIdConnectProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeClientIdFromOpenIdConnectProvider({
    body2: { openIdConnectProviderArn: "some example string", clientId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveClientIdFromOpenIdConnectProviderRequest](src/models/action-remove-client-id-from-open-id-connect-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeClientIdFromOpenIdConnectProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveClientIdFromOpenIdConnectProviderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeClientIdFromOpenIdConnectProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveClientIdFromOpenIdConnectProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetNotificationSettings(request?: Operations.ResetNotificationSettingsRequest, options?: RequestOptions): ApiPromise&lt;ResetNotificationSettingsResponse, Operations.ResetNotificationSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets the custom notification setting to IAM Roles Anywhere default setting. Required permissions: rolesanywhere:ResetNotificationSettings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.resetNotificationSettings({
    body: {
      trustAnchorId: "c2505e61-2fc1-4a18-9fcf-94e18a22928b",
      notificationSettingKeys: [{ event: "END_ENTITY_CERTIFICATE_EXPIRY" }],
    },
  });
  // TODO: Handle 'response' of type ResetNotificationSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResetNotificationSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .resetNotificationSettings({
    body: {
      trustAnchorId: "c2505e61-2fc1-4a18-9fcf-94e18a22928b",
      notificationSettingKeys: [{ event: "END_ENTITY_CERTIFICATE_EXPIRY" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResetNotificationSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResetNotificationsSettingsRequest](src/models/reset-notifications-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resetNotificationSettings(request)`

- **OnSuccess**: <code>[ResetNotificationSettingsResponse](src/models/reset-notification-settings-response.ts)</code>
- **OnError**: throws <code>[Operations.ResetNotificationSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resetNotificationSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResetNotificationSettingsResponse, Operations.ResetNotificationSettingsError&gt;</code>, with `result.value` of type <code>[ResetNotificationSettingsResponse](src/models/reset-notification-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resyncMfaDevice(request: Operations.ResyncMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ResyncMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.resyncMfaDevice({
    body2: {
      userName: "some example string",
      serialNumber: "some example string",
      authenticationCode1: "some example string",
      authenticationCode2: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResyncMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .resyncMfaDevice({
    body2: {
      userName: "some example string",
      serialNumber: "some example string",
      authenticationCode1: "some example string",
      authenticationCode2: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionResyncMfaDeviceRequest](src/models/action-resync-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resyncMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ResyncMfaDeviceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resyncMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ResyncMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendDelegationToken(request: Operations.SendDelegationTokenRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SendDelegationTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends the exchange token for an accepted delegation request. The exchange token is sent to the partner via an asynchronous notification channel, established by the partner. The delegation request must be in the ACCEPTED state when calling this API. After the SendDelegationToken API call is successful, the request transitions to a FINALIZED state and cannot be rolled back. However, a user may reject an accepted request before the SendDelegationToken API is called. For more details, see Managing Permissions for Delegation Requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.sendDelegationToken({ body2: { delegationRequestId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendDelegationTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .sendDelegationToken({ body2: { delegationRequestId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSendDelegationTokenRequest](src/models/action-send-delegation-token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendDelegationToken(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SendDelegationTokenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendDelegationToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SendDelegationTokenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setDefaultPolicyVersion(request: Operations.SetDefaultPolicyVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetDefaultPolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the specified version of the specified policy as the policy's default (operative) version. This operation affects all users, groups, and roles that the policy is attached to. To list the users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. For information about managed policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setDefaultPolicyVersion({
    body2: { policyArn: "some example string", versionId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetDefaultPolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setDefaultPolicyVersion({ body2: { policyArn: "some example string", versionId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetDefaultPolicyVersionRequest](src/models/action-set-default-policy-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setDefaultPolicyVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetDefaultPolicyVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setDefaultPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetDefaultPolicyVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setSecurityTokenServicePreferences(request: Operations.SetSecurityTokenServicePreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetSecurityTokenServicePreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the specified version of the global endpoint token as the token version used for the Amazon Web Services account. By default, Security Token Service (STS) is available as a global service, and all STS requests go to a single endpoint at https://sts.amazonaws.com. Amazon Web Services recommends using Regional STS endpoints to reduce latency, build in redundancy, and increase session token availability. For information about Regional endpoints for STS, see Security Token Service endpoints and quotas in the Amazon Web Services General Reference. If you make an STS call to the global endpoint, the resulting session tokens might be valid in some Regions but not others. It depends on the version that is set in this operation. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default. These tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However, version 2 tokens are longer and might affect systems where you temporarily store tokens. For information, see Activating and deactivating STS in an Amazon Web Services Region in the IAM User Guide. To view the current session token

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setSecurityTokenServicePreferences({
    body2: { globalEndpointTokenVersion: GlobalEndpointTokenVersion.V1Token },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetSecurityTokenServicePreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setSecurityTokenServicePreferences({
    body2: { globalEndpointTokenVersion: GlobalEndpointTokenVersion.V1Token },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetSecurityTokenServicePreferencesRequest](src/models/action-set-security-token-service-preferences-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setSecurityTokenServicePreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetSecurityTokenServicePreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setSecurityTokenServicePreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetSecurityTokenServicePreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>simulateCustomPolicy(request: Operations.SimulateCustomPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SimulateCustomPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Simulate how a set of IAM policies and optionally a resource-based policy works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The policies are provided as strings. The simulation does not perform the API operations; it only checks the authorization to determine if the simulated policies allow or deny the operations. You can simulate resources that don't exist in your account. If you want to simulate existing policies that are attached to an IAM user, group, or role, use SimulatePrincipalPolicy instead. Context keys are variables that are maintained by Amazon Web Services and its services and which provide details about the context of an API query request. You can use the Condition element of an IAM policy to evaluate context keys. To get the list of context keys that the policies require for correct simulation, use GetContextKeysForCustomPolicy. If the output is long, you can use MaxItems and Marker parameters to paginate the results. The IAM policy simulator evaluates statements in identity-based policies, service control policies (SCPs) including their condition keys and resource scoping, and the inputs that you 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.simulateCustomPolicy({
    body2: { policyInputList: ["some example string"], actionNames: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SimulateCustomPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .simulateCustomPolicy({
    body2: { policyInputList: ["some example string"], actionNames: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSimulateCustomPolicyRequest](src/models/action-simulate-custom-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.simulateCustomPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SimulateCustomPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.simulateCustomPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SimulateCustomPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>simulatePrincipalPolicy(request: Operations.SimulatePrincipalPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SimulatePrincipalPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Simulate how a set of IAM policies attached to an IAM entity works with a list of API operations and Amazon Web Services resources to determine the policies' effective permissions. The entity can be an IAM user, group, or role. If you specify a user, then the simulation also includes all of the policies that are attached to groups that the user belongs to. You can simulate resources that don't exist in your account. You can optionally include a list of one or more additional policies specified as strings to include in the simulation. If you want to simulate only policies specified as strings, use SimulateCustomPolicy instead. You can also optionally include one resource-based policy to be evaluated with each of the resources included in the simulation for IAM users only. The simulation does not perform the API operations; it only checks the authorization to determine if the simulated policies allow or deny the operations. For cross-account simulations, EvalDecisionDetails returns the decision for each policy type (identity-based policy, resource-based policy, and permissions boundary). This helps you identify which policy type is responsible for an allow or deny decision when polic

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.simulatePrincipalPolicy({
    body2: { policySourceArn: "some example string", actionNames: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SimulatePrincipalPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .simulatePrincipalPolicy({
    body2: { policySourceArn: "some example string", actionNames: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSimulatePrincipalPolicyRequest](src/models/action-simulate-principal-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.simulatePrincipalPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SimulatePrincipalPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.simulatePrincipalPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SimulatePrincipalPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request?: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches tags to a resource. Required permissions: rolesanywhere:TagResource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResource();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.tagResource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagResourceRequest](src/models/tag-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request?: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from the resource. Required permissions: rolesanywhere:UntagResource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResource();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.untagResource().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UntagResourceRequest](src/models/untag-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssumeRolePolicy(request: Operations.UpdateAssumeRolePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateAssumeRolePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see Using roles to delegate permissions and federate identities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateAssumeRolePolicy({
    body2: { roleName: "some example string", policyDocument: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAssumeRolePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateAssumeRolePolicy({
    body2: { roleName: "some example string", policyDocument: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateAssumeRolePolicyRequest](src/models/action-update-assume-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAssumeRolePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateAssumeRolePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAssumeRolePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateAssumeRolePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOpenIdConnectProviderThumbprint(request: Operations.UpdateOpenIdConnectProviderThumbprintRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateOpenIdConnectProviderThumbprintError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the existing list of server certificate thumbprints associated with an OpenID Connect (OIDC) provider resource object with a new list of thumbprints. The list that you pass with this operation completely replaces the existing list of thumbprints. (The lists are not merged.) Typically, you need to update a thumbprint only when the identity provider certificate changes, which occurs rarely. However, if the provider's certificate does change, any attempt to assume an IAM role that specifies the OIDC provider as a principal fails until the certificate thumbprint is updated. Amazon Web Services secures communication with OIDC identity providers (IdPs) using our library of trusted root certificate authorities (CAs) to verify the JSON Web Key Set (JWKS) endpoint's TLS certificate. If your OIDC IdP relies on a certificate that is not signed by one of these trusted CAs, only then we secure communication using the thumbprints set in the IdP's configuration. Trust for the OIDC provider is derived from the provider certificate and is validated by the thumbprint. Therefore, it is best to limit access to the UpdateOpenIDConnectProviderThumbprint operation to highly privileged users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateOpenIdConnectProviderThumbprint({
    body2: { openIdConnectProviderArn: "some example string", thumbprintList: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateOpenIdConnectProviderThumbprintError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateOpenIdConnectProviderThumbprint({
    body2: { openIdConnectProviderArn: "some example string", thumbprintList: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateOpenIdConnectProviderThumbprintRequest](src/models/action-update-open-id-connect-provider-thumbprint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateOpenIdConnectProviderThumbprint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateOpenIdConnectProviderThumbprintError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateOpenIdConnectProviderThumbprint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateOpenIdConnectProviderThumbprintError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRoleDescription(request: Operations.UpdateRoleDescriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateRoleDescriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use UpdateRole instead. Modifies only the description of a role. This operation performs the same function as the Description parameter in the UpdateRole operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateRoleDescription({
    body2: { roleName: "some example string", description: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRoleDescriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRoleDescription({ body2: { roleName: "some example string", description: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateRoleDescriptionRequest](src/models/action-update-role-description-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRoleDescription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateRoleDescriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRoleDescription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateRoleDescriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadSshPublicKey(request: Operations.UploadSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UploadSshPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads an SSH public key and associates it with the specified IAM user. The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.uploadSshPublicKey({
    body2: { userName: "some example string", sshPublicKeyBody: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UploadSshPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .uploadSshPublicKey({ body2: { userName: "some example string", sshPublicKeyBody: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUploadSshPublicKeyRequest](src/models/action-upload-ssh-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.uploadSshPublicKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UploadSshPublicKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.uploadSshPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UploadSshPublicKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadServerCertificate(request: Operations.UploadServerCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UploadServerCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded. We recommend that you use Certificate Manager to provision, manage, and deploy your server certificates. With ACM you can request a certificate, deploy it to Amazon Web Services resources, and let ACM handle certificate renewals for you. Certificates provided by ACM are free. For more information about using ACM, see the Certificate Manager User Guide. For more information about working with server certificates, see Working with server certificates in the IAM User Guide. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM. For information about the number of server certificates you can upload, see IAM and STS quotas in the IAM User Guide. Because the body of the public key certificate, private key, and the certificate chain can be large, you should use POST rather than GET when calling UploadServerCertificate. For information about setting up signatures and authorization through the API, see Signi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.uploadServerCertificate({
    body2: {
      serverCertificateName: "some example string",
      certificateBody: "some example string",
      privateKey: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UploadServerCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .uploadServerCertificate({
    body2: {
      serverCertificateName: "some example string",
      certificateBody: "some example string",
      privateKey: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUploadServerCertificateRequest](src/models/action-upload-server-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.uploadServerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UploadServerCertificateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.uploadServerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UploadServerCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadSigningCertificate(request: Operations.UploadSigningCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UploadSigningCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads an X.509 signing certificate and associates it with the specified IAM user. Some Amazon Web Services services require you to use certificates to validate requests that are signed with a corresponding private key. When you upload the certificate, its default status is Active. For information about when you would use an X.509 signing certificate, see Managing server certificates in IAM in the IAM User Guide. If the UserName is not specified, the IAM user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users. Because the body of an X.509 certificate can be large, you should use POST rather than GET when calling UploadSigningCertificate. For information about setting up signatures and authorization through the API, see Signing Amazon Web Services API requests in the Amazon Web Services General Reference. For general information about using the Query API with IAM, see Making query requests in t

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.uploadSigningCertificate({ body2: { certificateBody: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UploadSigningCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .uploadSigningCertificate({ body2: { certificateBody: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUploadSigningCertificateRequest](src/models/action-upload-signing-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.uploadSigningCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UploadSigningCertificateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.uploadSigningCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UploadSigningCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policies

> Source: [Policies](src/resources/policies.ts)

<details>
<summary><code>attachRolePolicy(request: Policies.AttachRolePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.AttachRolePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. You cannot use a managed policy as the role's trust policy. The role's trust policy is created at the same time as the role, using CreateRole . You can update a role's trust policy using UpdateAssumerolePolicy . Use this operation to attach a managed policy to a role. To embed an inline policy in a role, use PutRolePolicy . For more information about policies, see Managed policies and inline policies in the IAM User Guide. As a best practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.attachRolePolicy({
    body2: { roleName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.AttachRolePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .attachRolePolicy({ body2: { roleName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAttachRolePolicyRequest](src/models/action-attach-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.attachRolePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.AttachRolePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.attachRolePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.AttachRolePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>attachUserPolicy(request: Policies.AttachUserPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.AttachUserPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified managed policy to the specified user. You use this operation to attach a managed policy to a user. To embed an inline policy in a user, use PutUserPolicy . As a best practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the IAM User Guide. For more information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.attachUserPolicy({
    body2: { userName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.AttachUserPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .attachUserPolicy({ body2: { userName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAttachUserPolicyRequest](src/models/action-attach-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.attachUserPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.AttachUserPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.attachUserPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.AttachUserPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPolicy(request: Policies.CreatePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.CreatePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new managed policy for your Amazon Web Services account. This operation creates a policy version with a version identifier of v1 and sets v1 as the policy's default version. For more information about policy versions, see Versioning for managed policies in the IAM User Guide. As a best practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the IAM User Guide. For more information about managed policies in general, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.createPolicy({
    body2: { policyName: "some example string", policyDocument: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.CreatePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .createPolicy({ body2: { policyName: "some example string", policyDocument: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreatePolicyRequest](src/models/action-create-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.createPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.CreatePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.createPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.CreatePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePolicy(request: Policies.DeletePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.DeletePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified managed policy. Before you can delete a managed policy, you must first detach the policy from all users, groups, and roles that it is attached to. In addition, you must delete all the policy's versions. The following steps describe the process for deleting a managed policy: Detach the policy from all users, groups, and roles that the policy is attached to, using DetachUserPolicy, DetachGroupPolicy, or DetachRolePolicy. To list all the users, groups, and roles that a policy is attached to, use ListEntitiesForPolicy. Delete all versions of the policy using DeletePolicyVersion. To list the policy's versions, use ListPolicyVersions. You cannot use DeletePolicyVersion to delete the version that is marked as the default version. You delete the policy's default version in the next step of the process. Delete the policy (this automatically deletes the policy's default version) using this operation. For information about managed policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.deletePolicy({ body2: { policyArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Policies.DeletePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .deletePolicy({ body2: { policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeletePolicyRequest](src/models/action-delete-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.deletePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.DeletePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.deletePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.DeletePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachRolePolicy(request: Policies.DetachRolePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.DetachRolePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified managed policy from the specified role. A role can also have inline policies embedded with it. To delete an inline policy, use DeleteRolePolicy. For information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.detachRolePolicy({
    body2: { roleName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.DetachRolePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .detachRolePolicy({ body2: { roleName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetachRolePolicyRequest](src/models/action-detach-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.detachRolePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.DetachRolePolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.detachRolePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.DetachRolePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachUserPolicy(request: Policies.DetachUserPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.DetachUserPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified managed policy from the specified user. A user can also have inline policies embedded with it. To delete an inline policy, use DeleteUserPolicy. For information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.detachUserPolicy({
    body2: { userName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.DetachUserPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .detachUserPolicy({ body2: { userName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetachUserPolicyRequest](src/models/action-detach-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.detachUserPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.DetachUserPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.detachUserPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.DetachUserPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicy(request: Policies.GetPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.GetPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified managed policy, including the policy's default version and the total number of IAM users, groups, and roles to which the policy is attached. To retrieve the list of the specific users, groups, and roles that the policy is attached to, use ListEntitiesForPolicy. This operation returns metadata about the policy. To retrieve the actual policy document for a specific version of the policy, use GetPolicyVersion. This operation retrieves information about managed policies. To retrieve information about an inline policy that is embedded with an IAM user, group, or role, use GetUserPolicy, GetGroupPolicy, or GetRolePolicy. For more information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.getPolicy({ body2: { policyArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Policies.GetPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.getPolicy({ body2: { policyArn: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetPolicyRequest](src/models/action-get-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.getPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.GetPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.getPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.GetPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicies(request: Policies.ListPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.ListPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the managed policies that are available in your Amazon Web Services account, including your own customer-defined managed policies and all Amazon Web Services managed policies. You can filter the list of policies that is returned using the optional OnlyAttached, Scope, and PathPrefix parameters. For example, to list only the customer managed policies in your Amazon Web Services account, set Scope to Local. To list only Amazon Web Services managed policies, set Scope to AWS. You can paginate the results using the MaxItems and Marker parameters. For more information about managed policies, see Managed policies and inline policies in the IAM User Guide. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a customer manged policy, see GetPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.listPolicies({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Policies.ListPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies.listPolicies({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListPoliciesRequest](src/models/action-list-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.listPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.ListPoliciesError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.listPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.ListPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagPolicy(request: Policies.TagPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.TagPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an IAM customer managed policy. If a tag with the same key name already exists, then that tag is overwritten with the new value. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use tags to restrict access to only an IAM customer managed policy that has a specified tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created. For more information about tagging, see Tagging IAM resources in the IAM User Guide. Amazon Web Services always interprets the tag Value as a single string. If you need to store 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.tagPolicy({
    body2: {
      policyArn: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.TagPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .tagPolicy({
    body2: {
      policyArn: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagPolicyRequest](src/models/action-tag-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.tagPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.TagPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.tagPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.TagPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagPolicy(request: Policies.UntagPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Policies.UntagPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the customer managed policy. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policies.untagPolicy({
    body2: { policyArn: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Policies.UntagPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policies
  .untagPolicy({ body2: { policyArn: "some example string", tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagPolicyRequest](src/models/action-untag-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policies.untagPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policies.UntagPolicyError](src/resources/policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policies.untagPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policies.UntagPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PolicyVersionApi

> Source: [PolicyVersionApi](src/resources/policy-version-api.ts)

<details>
<summary><code>createPolicyVersion(request: PolicyVersionApi.CreatePolicyVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PolicyVersionApi.CreatePolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new version of the specified managed policy. To update a managed policy, you create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must delete an existing version using DeletePolicyVersion before you create a new version. Optionally, you can set the new version as the policy's default version. The default version is the version that is in effect for the IAM users, groups, and roles to which the policy is attached. For more information about managed policy versions, see Versioning for managed policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policyVersionApi.createPolicyVersion({
    body2: { policyArn: "some example string", policyDocument: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type PolicyVersionApi.CreatePolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyVersionApi
  .createPolicyVersion({ body2: { policyArn: "some example string", policyDocument: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreatePolicyVersionRequest](src/models/action-create-policy-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyVersionApi.createPolicyVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PolicyVersionApi.CreatePolicyVersionError](src/resources/policy-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyVersionApi.createPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PolicyVersionApi.CreatePolicyVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePolicyVersion(request: PolicyVersionApi.DeletePolicyVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PolicyVersionApi.DeletePolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified version from the specified managed policy. You cannot delete the default version from a policy using this operation. To delete the default version from a policy, use DeletePolicy. To find out which version of a policy is marked as the default version, use ListPolicyVersions. For information about versions for managed policies, see Versioning for managed policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policyVersionApi.deletePolicyVersion({
    body2: { policyArn: "some example string", versionId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type PolicyVersionApi.DeletePolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyVersionApi
  .deletePolicyVersion({ body2: { policyArn: "some example string", versionId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeletePolicyVersionRequest](src/models/action-delete-policy-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyVersionApi.deletePolicyVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PolicyVersionApi.DeletePolicyVersionError](src/resources/policy-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyVersionApi.deletePolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PolicyVersionApi.DeletePolicyVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPolicyVersion(request: PolicyVersionApi.GetPolicyVersionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PolicyVersionApi.GetPolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified version of the specified managed policy, including the policy document. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding automatically. To list the available versions for a policy, use ListPolicyVersions. This operation retrieves information about managed policies. To retrieve information about an inline policy that is embedded in a user, group, or role, use GetUserPolicy, GetGroupPolicy, or GetRolePolicy. For more information about the types of policies, see Managed policies and inline policies in the IAM User Guide. For more information about managed policy versions, see Versioning for managed policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policyVersionApi.getPolicyVersion({
    body2: { policyArn: "some example string", versionId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type PolicyVersionApi.GetPolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyVersionApi
  .getPolicyVersion({ body2: { policyArn: "some example string", versionId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetPolicyVersionRequest](src/models/action-get-policy-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyVersionApi.getPolicyVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PolicyVersionApi.GetPolicyVersionError](src/resources/policy-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyVersionApi.getPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PolicyVersionApi.GetPolicyVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPolicyVersions(request: PolicyVersionApi.ListPolicyVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PolicyVersionApi.ListPolicyVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about the versions of the specified managed policy, including the version that is currently set as the policy's default version. For more information about managed policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policyVersionApi.listPolicyVersions({ body2: { policyArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type PolicyVersionApi.ListPolicyVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policyVersionApi
  .listPolicyVersions({ body2: { policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListPolicyVersionsRequest](src/models/action-list-policy-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policyVersionApi.listPolicyVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PolicyVersionApi.ListPolicyVersionsError](src/resources/policy-version-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policyVersionApi.listPolicyVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PolicyVersionApi.ListPolicyVersionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Profile

> Source: [Profile](src/resources/profile.ts)

<details>
<summary><code>createProfile2(request?: Profile.CreateProfile2Request, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Profile.CreateProfile2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a profile, a list of the roles that Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. Required permissions: rolesanywhere:CreateProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profile.createProfile2();
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Profile.CreateProfile2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profile.createProfile2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProfilesRequest](src/models/profiles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profile.createProfile2(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Profile.CreateProfile2Error](src/resources/profile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profile.createProfile2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Profile.CreateProfile2Error&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProfile(request: Profile.DeleteProfileRequest, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Profile.DeleteProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a profile. Required permissions: rolesanywhere:DeleteProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profile.deleteProfile({ profileId: "some example string" });
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Profile.DeleteProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profile.deleteProfile({ profileId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profile.deleteProfile(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Profile.DeleteProfileError](src/resources/profile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profile.deleteProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Profile.DeleteProfileError&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProfile(request: Profile.GetProfileRequest, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Profile.GetProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a profile. Required permissions: rolesanywhere:GetProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profile.getProfile({ profileId: "some example string" });
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Profile.GetProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profile.getProfile({ profileId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profile.getProfile(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Profile.GetProfileError](src/resources/profile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profile.getProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Profile.GetProfileError&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfiles2(request?: Profile.ListProfiles2Request, options?: RequestOptions): ApiPromise&lt;ListProfilesResponse, Profile.ListProfiles2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all profiles in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListProfiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profile.listProfiles2();
  // TODO: Handle 'response' of type ListProfilesResponse
} catch (err) {
  // TODO: Handle 'err' of type Profile.ListProfiles2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profile.listProfiles2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProfilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profile.listProfiles2(request)`

- **OnSuccess**: <code>[ListProfilesResponse](src/models/list-profiles-response.ts)</code>
- **OnError**: throws <code>[Profile.ListProfiles2Error](src/resources/profile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profile.listProfiles2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProfilesResponse, Profile.ListProfiles2Error&gt;</code>, with `result.value` of type <code>[ListProfilesResponse](src/models/list-profiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProfile(request: Profile.UpdateProfileRequest, options?: RequestOptions): ApiPromise&lt;ProfileDetailResponse, Profile.UpdateProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a profile, a list of the roles that IAM Roles Anywhere service is trusted to assume. You use profiles to intersect permissions with IAM managed policies. Required permissions: rolesanywhere:UpdateProfile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profile.updateProfile({ profileId: "some example string" });
  // TODO: Handle 'response' of type ProfileDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Profile.UpdateProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profile.updateProfile({ profileId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProfileDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | The unique identifier of the profile. |
| <code>body?</code> | <code>[ProfileRequest](src/models/profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profile.updateProfile(request)`

- **OnSuccess**: <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: throws <code>[Profile.UpdateProfileError](src/resources/profile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profile.updateProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProfileDetailResponse, Profile.UpdateProfileError&gt;</code>, with `result.value` of type <code>[ProfileDetailResponse](src/models/profile-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RolePolicy

> Source: [RolePolicy](src/resources/role-policy.ts)

<details>
<summary><code>attachRolePolicy2(request: RolePolicy.AttachRolePolicy2Request, options?: RequestOptions): ApiPromise&lt;undefined, RolePolicy.AttachRolePolicy2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified managed policy to the specified IAM role. When you attach a managed policy to a role, the managed policy becomes part of the role's permission (access) policy. You cannot use a managed policy as the role's trust policy. The role's trust policy is created at the same time as the role, using CreateRole . You can update a role's trust policy using UpdateAssumerolePolicy . Use this operation to attach a managed policy to a role. To embed an inline policy in a role, use PutRolePolicy . For more information about policies, see Managed policies and inline policies in the IAM User Guide. As a best practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rolePolicy.attachRolePolicy2({
    body2: { roleName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type RolePolicy.AttachRolePolicy2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rolePolicy
  .attachRolePolicy2({ body2: { roleName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAttachRolePolicyRequest](src/models/action-attach-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rolePolicy.attachRolePolicy2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RolePolicy.AttachRolePolicy2Error](src/resources/role-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rolePolicy.attachRolePolicy2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RolePolicy.AttachRolePolicy2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRolePolicy(request: RolePolicy.DeleteRolePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RolePolicy.DeleteRolePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified inline policy that is embedded in the specified IAM role. A role can also have managed policies attached to it. To detach a managed policy from a role, use DetachRolePolicy. For more information about policies, refer to Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rolePolicy.deleteRolePolicy({
    body2: { roleName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type RolePolicy.DeleteRolePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rolePolicy
  .deleteRolePolicy({ body2: { roleName: "some example string", policyName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteRolePolicyRequest](src/models/action-delete-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rolePolicy.deleteRolePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RolePolicy.DeleteRolePolicyError](src/resources/role-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rolePolicy.deleteRolePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RolePolicy.DeleteRolePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachRolePolicy2(request: RolePolicy.DetachRolePolicy2Request, options?: RequestOptions): ApiPromise&lt;undefined, RolePolicy.DetachRolePolicy2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified managed policy from the specified role. A role can also have inline policies embedded with it. To delete an inline policy, use DeleteRolePolicy. For information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rolePolicy.detachRolePolicy2({
    body2: { roleName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type RolePolicy.DetachRolePolicy2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rolePolicy
  .detachRolePolicy2({ body2: { roleName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetachRolePolicyRequest](src/models/action-detach-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rolePolicy.detachRolePolicy2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RolePolicy.DetachRolePolicy2Error](src/resources/role-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rolePolicy.detachRolePolicy2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RolePolicy.DetachRolePolicy2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRolePolicy(request: RolePolicy.GetRolePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RolePolicy.GetRolePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified inline policy document that is embedded with the specified IAM role. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding automatically. An IAM role can also have managed policies attached to it. To retrieve a managed policy document that is attached to a role, use GetPolicy to determine the policy's default version, then use GetPolicyVersion to retrieve the policy document. For more information about policies, see Managed policies and inline policies in the IAM User Guide. For more information about roles, see IAM roles in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rolePolicy.getRolePolicy({
    body2: { roleName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type RolePolicy.GetRolePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rolePolicy
  .getRolePolicy({ body2: { roleName: "some example string", policyName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetRolePolicyRequest](src/models/action-get-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rolePolicy.getRolePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RolePolicy.GetRolePolicyError](src/resources/role-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rolePolicy.getRolePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RolePolicy.GetRolePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRolePolicies(request: RolePolicy.ListRolePoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RolePolicy.ListRolePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the names of the inline policies that are embedded in the specified IAM role. An IAM role can also have managed policies attached to it. To list the managed policies that are attached to a role, use ListAttachedRolePolicies. For more information about policies, see Managed policies and inline policies in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. If there are no inline policies embedded with the specified role, the operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rolePolicy.listRolePolicies({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type RolePolicy.ListRolePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rolePolicy
  .listRolePolicies({ body2: { roleName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListRolePoliciesRequest](src/models/action-list-role-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rolePolicy.listRolePolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RolePolicy.ListRolePoliciesError](src/resources/role-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rolePolicy.listRolePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RolePolicy.ListRolePoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRolePolicy(request: RolePolicy.PutRolePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RolePolicy.PutRolePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates an inline policy document that is embedded in the specified IAM role. When you embed an inline policy in a role, the inline policy is used as part of the role's access (permissions) policy. The role's trust policy is created at the same time as the role, using CreateRole . You can update a role's trust policy using UpdateAssumeRolePolicy . For more information about roles, see IAM roles in the IAM User Guide. A role can also have a managed policy attached to it. To attach a managed policy to a role, use AttachRolePolicy . To create a new managed policy, use CreatePolicy . For information about policies, see Managed policies and inline policies in the IAM User Guide. For information about the maximum number of inline policies that you can embed with a role, see IAM and STS quotas in the IAM User Guide. Because policy documents can be large, you should use POST rather than GET when calling PutRolePolicy. For general information about using the Query API with IAM, see Making query requests in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rolePolicy.putRolePolicy({
    body2: {
      roleName: "some example string",
      policyName: "some example string",
      policyDocument: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type RolePolicy.PutRolePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rolePolicy
  .putRolePolicy({
    body2: {
      roleName: "some example string",
      policyName: "some example string",
      policyDocument: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPutRolePolicyRequest](src/models/action-put-role-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rolePolicy.putRolePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RolePolicy.PutRolePolicyError](src/resources/role-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rolePolicy.putRolePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RolePolicy.PutRolePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Roles

> Source: [Roles](src/resources/roles.ts)

<details>
<summary><code>addRoleToInstanceProfile(request: Roles.AddRoleToInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.AddRoleToInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified IAM role to the specified instance profile. An instance profile can contain only one role, and this quota cannot be increased. You can remove the existing role and then add a different role to an instance profile. You must then wait for the change to appear across all of Amazon Web Services because of eventual consistency. To force the change, you must disassociate the instance profile and then associate the instance profile, or you can stop your instance and then restart it. The caller of this operation must be granted the PassRole permission on the IAM role by a permissions policy. When using the iam:AssociatedResourceArn condition in a policy to restrict the PassRole IAM action, special considerations apply if the policy is intended to define access for the AddRoleToInstanceProfile action. In this case, you cannot specify a Region or instance ID in the EC2 instance ARN. The ARN value must be arn:aws:ec2:*:CallerAccountId:instance/*. Using any other ARN value may lead to unexpected evaluation results. For more information about roles, see IAM roles in the IAM User Guide. For more information about instance profiles, see Using instance profiles in the IAM User G

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.addRoleToInstanceProfile({
    body2: { instanceProfileName: "some example string", roleName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Roles.AddRoleToInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles
  .addRoleToInstanceProfile({
    body2: { instanceProfileName: "some example string", roleName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddRoleToInstanceProfileRequest](src/models/action-add-role-to-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.addRoleToInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.AddRoleToInstanceProfileError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.addRoleToInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.AddRoleToInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeRole2(request: Roles.AssumeRole2Request, options?: RequestOptions): ApiPromise&lt;undefined, Roles.AssumeRole2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of temporary security credentials that you can use to access Amazon Web Services resources. These temporary credentials consist of an access key ID, a secret access key, and a security token. Typically, you use AssumeRole within your account or for cross-account access. For a comparison of AssumeRole with other API operations that produce temporary credentials, see Requesting Temporary Security Credentials and Compare STS credentials in the IAM User Guide. Permissions The temporary security credentials created by AssumeRole can be used to make API calls to any Amazon Web Services service with the following exception: You cannot call the Amazon Web Services STS GetFederationToken or GetSessionToken API operations. (Optional) You can pass inline or managed session policies to this operation. You can pass a single JSON policy document to use as an inline session policy. You can also specify up to 10 managed policy Amazon Resource Names (ARNs) to use as managed session policies. The plaintext that you use for both inline and managed session policies can't exceed 2,048 characters. Passing policies to this operation returns new temporary credentials. The resulting session's

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.assumeRole2({
    body2: { roleArn: "some example string", roleSessionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Roles.AssumeRole2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles
  .assumeRole2({ body2: { roleArn: "some example string", roleSessionName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAssumeRoleRequest](src/models/action-assume-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.assumeRole2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.AssumeRole2Error](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.assumeRole2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.AssumeRole2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRole(request: Roles.CreateRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.CreateRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new role for your Amazon Web Services account. For more information about roles, see IAM roles in the IAM User Guide. For information about quotas for role names and the number of roles you can create, see IAM and STS quotas in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.createRole({
    body2: { roleName: "some example string", assumeRolePolicyDocument: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Roles.CreateRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles
  .createRole({ body2: { roleName: "some example string", assumeRolePolicyDocument: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateRoleRequest](src/models/action-create-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.createRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.CreateRoleError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.createRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.CreateRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRole(request: Roles.DeleteRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.DeleteRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified role. Unlike the Amazon Web Services Management Console, when you delete a role programmatically, you must delete the items attached to the role manually, or the deletion fails. For more information, see Deleting an IAM role. Before attempting to delete a role, remove the following attached items: Inline policies (DeleteRolePolicy) Attached managed policies (DetachRolePolicy) Instance profile (RemoveRoleFromInstanceProfile) Optional – Delete instance profile after detaching from role for resource clean up (DeleteInstanceProfile) Make sure that you do not have any Amazon EC2 instances running with the role you are about to delete. Deleting a role or instance profile that is associated with a running instance will break any applications running on the instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.deleteRole({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Roles.DeleteRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles.deleteRole({ body2: { roleName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteRoleRequest](src/models/action-delete-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.deleteRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.DeleteRoleError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.deleteRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.DeleteRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRole(request: Roles.GetRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.GetRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified role, including the role's path, GUID, ARN, and the role's trust policy that grants permission to assume the role. For more information about roles, see IAM roles in the IAM User Guide. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding automatically.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.getRole({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Roles.GetRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles.getRole({ body2: { roleName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetRoleRequest](src/models/action-get-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.getRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.GetRoleError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.getRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.GetRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRoles(request: Roles.ListRolesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.ListRolesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IAM roles that have the specified path prefix. If there are none, the operation returns an empty list. For more information about roles, see IAM roles in the IAM User Guide. IAM resource-listing operations return a subset of the available attributes for the resource. This operation does not return the following attributes, even though they are an attribute of the returned object: PermissionsBoundary RoleLastUsed Tags To view all of the information for a role, see GetRole. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.listRoles({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Roles.ListRolesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles.listRoles({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListRolesRequest](src/models/action-list-roles-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.listRoles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.ListRolesError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.listRoles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.ListRolesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeRoleFromInstanceProfile(request: Roles.RemoveRoleFromInstanceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.RemoveRoleFromInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified IAM role from the specified Amazon EC2 instance profile. Make sure that you do not have any Amazon EC2 instances running with the role you are about to remove from the instance profile. Removing a role from an instance profile that is associated with a running instance might break any applications running on the instance. For more information about roles, see IAM roles in the IAM User Guide. For more information about instance profiles, see Using instance profiles in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.removeRoleFromInstanceProfile({
    body2: { instanceProfileName: "some example string", roleName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Roles.RemoveRoleFromInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles
  .removeRoleFromInstanceProfile({
    body2: { instanceProfileName: "some example string", roleName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveRoleFromInstanceProfileRequest](src/models/action-remove-role-from-instance-profile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.removeRoleFromInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.RemoveRoleFromInstanceProfileError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.removeRoleFromInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.RemoveRoleFromInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagRole(request: Roles.TagRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.TagRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an IAM role. The role can be a regular role or a service-linked role. If a tag with the same key name already exists, then that tag is overwritten with the new value. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use tags to restrict access to only an IAM role that has a specified tag attached. You can also restrict access to only those resources that have a certain tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. Cost allocation - Use tags to help track which individuals and teams are using which Amazon Web Services resources. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire req

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.tagRole({
    body2: {
      roleName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Roles.TagRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles
  .tagRole({
    body2: {
      roleName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagRoleRequest](src/models/action-tag-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.tagRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.TagRoleError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.tagRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.TagRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagRole(request: Roles.UntagRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.UntagRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the role. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.untagRole({
    body2: { roleName: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Roles.UntagRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles
  .untagRole({ body2: { roleName: "some example string", tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagRoleRequest](src/models/action-untag-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.untagRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.UntagRoleError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.untagRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.UntagRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRole(request: Roles.UpdateRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Roles.UpdateRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description or maximum session duration setting of a role.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roles.updateRole({ body2: { roleName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Roles.UpdateRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roles.updateRole({ body2: { roleName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateRoleRequest](src/models/action-update-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roles.updateRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roles.UpdateRoleError](src/resources/roles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roles.updateRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roles.UpdateRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SamlProvider

> Source: [SamlProvider](src/resources/saml-provider.ts)

<details>
<summary><code>createSamlProvider(request: SamlProvider.CreateSamlProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.CreateSamlProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an IAM resource that describes an identity provider (IdP) that supports SAML 2.0. The SAML provider resource that you create with this operation can be used as a principal in an IAM role's trust policy. Such a policy can enable federated users who sign in using the SAML IdP to assume the role. You can create an IAM role that supports Web-based single sign-on (SSO) to the Amazon Web Services Management Console or one that supports API access to Amazon Web Services. When you create the SAML provider resource, you upload a SAML metadata document that you get from your IdP. That document includes the issuer's name, expiration information, and keys that can be used to validate the SAML authentication response (assertions) that the IdP sends. You must generate the metadata document using the identity management software that is used as your organization's IdP. This operation requires Signature Version 4. For more information, see Enabling SAML 2.0 federated users to access the Amazon Web Services Management Console and About SAML 2.0-based federation in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.createSamlProvider({
    body2: { samlMetadataDocument: "some example string", name: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.CreateSamlProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider
  .createSamlProvider({ body2: { samlMetadataDocument: "some example string", name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateSamlProviderRequest](src/models/action-create-saml-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.createSamlProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.CreateSamlProviderError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.createSamlProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.CreateSamlProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSamlProvider(request: SamlProvider.DeleteSamlProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.DeleteSamlProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a SAML provider resource in IAM. Deleting the provider resource from IAM does not update any roles that reference the SAML provider resource's ARN as a principal in their trust policies. Any attempt to assume a role that references a non-existent provider resource ARN fails. This operation requires Signature Version 4.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.deleteSamlProvider({ body2: { samlProviderArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.DeleteSamlProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider
  .deleteSamlProvider({ body2: { samlProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteSamlProviderRequest](src/models/action-delete-saml-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.deleteSamlProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.DeleteSamlProviderError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.deleteSamlProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.DeleteSamlProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSamlProvider(request: SamlProvider.GetSamlProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.GetSamlProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated. This operation requires Signature Version 4.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.getSamlProvider({ body2: { samlProviderArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.GetSamlProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider
  .getSamlProvider({ body2: { samlProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetSamlProviderRequest](src/models/action-get-saml-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.getSamlProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.GetSamlProviderError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.getSamlProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.GetSamlProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSamlProviders(request: SamlProvider.ListSamlProvidersRequest, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.ListSamlProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the SAML provider resource objects defined in IAM in the account. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a SAML provider, see GetSAMLProvider. This operation requires Signature Version 4.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.listSamlProviders({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.ListSamlProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider.listSamlProviders({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListSamlProvidersRequest](src/models/action-list-saml-providers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.listSamlProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.ListSamlProvidersError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.listSamlProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.ListSamlProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagSamlProvider(request: SamlProvider.TagSamlProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.TagSamlProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to a Security Assertion Markup Language (SAML) identity provider. For more information about these providers, see About SAML 2.0-based federation . If a tag with the same key name already exists, then that tag is overwritten with the new value. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use tags to restrict access to only a SAML identity provider that has a specified tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created. For more information about tagging, see Tagging IAM resources in the IA

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.tagSamlProvider({
    body2: {
      samlProviderArn: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.TagSamlProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider
  .tagSamlProvider({
    body2: {
      samlProviderArn: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagSamlProviderRequest](src/models/action-tag-saml-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.tagSamlProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.TagSamlProviderError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.tagSamlProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.TagSamlProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagSamlProvider(request: SamlProvider.UntagSamlProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.UntagSamlProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified Security Assertion Markup Language (SAML) identity provider in IAM. For more information about these providers, see About web identity federation. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.untagSamlProvider({
    body2: { samlProviderArn: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.UntagSamlProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider
  .untagSamlProvider({ body2: { samlProviderArn: "some example string", tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagSamlProviderRequest](src/models/action-untag-saml-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.untagSamlProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.UntagSamlProviderError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.untagSamlProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.UntagSamlProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSamlProvider(request: SamlProvider.UpdateSamlProviderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SamlProvider.UpdateSamlProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the metadata document, SAML encryption settings, and private keys for an existing SAML provider. To rotate private keys, add your new private key and then remove the old key in a separate request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.samlProvider.updateSamlProvider({ body2: { samlProviderArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type SamlProvider.UpdateSamlProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.samlProvider
  .updateSamlProvider({ body2: { samlProviderArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateSamlProviderRequest](src/models/action-update-saml-provider-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.samlProvider.updateSamlProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SamlProvider.UpdateSamlProviderError](src/resources/saml-provider.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.samlProvider.updateSamlProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SamlProvider.UpdateSamlProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ServerCertificateApi

> Source: [ServerCertificateApi](src/resources/server-certificate-api.ts)

<details>
<summary><code>deleteServerCertificate(request: ServerCertificateApi.DeleteServerCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServerCertificateApi.DeleteServerCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified server certificate. For more information about working with server certificates, see Working with server certificates in the IAM User Guide. This topic also includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM. If you are using a server certificate with Elastic Load Balancing, deleting the certificate could have implications for your application. If Elastic Load Balancing doesn't detect the deletion of bound certificates, it may continue to use the certificates. This could cause Elastic Load Balancing to stop accepting traffic. We recommend that you remove the reference to the certificate from Elastic Load Balancing before using this command to delete the certificate. For more information, see DeleteLoadBalancerListeners in the Elastic Load Balancing API Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverCertificateApi.deleteServerCertificate({
    body2: { serverCertificateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServerCertificateApi.DeleteServerCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverCertificateApi
  .deleteServerCertificate({ body2: { serverCertificateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteServerCertificateRequest](src/models/action-delete-server-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverCertificateApi.deleteServerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerCertificateApi.DeleteServerCertificateError](src/resources/server-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverCertificateApi.deleteServerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerCertificateApi.DeleteServerCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServerCertificate(request: ServerCertificateApi.GetServerCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServerCertificateApi.GetServerCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified server certificate stored in IAM. For more information about working with server certificates, see Working with server certificates in the IAM User Guide. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverCertificateApi.getServerCertificate({
    body2: { serverCertificateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServerCertificateApi.GetServerCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverCertificateApi
  .getServerCertificate({ body2: { serverCertificateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetServerCertificateRequest](src/models/action-get-server-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverCertificateApi.getServerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerCertificateApi.GetServerCertificateError](src/resources/server-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverCertificateApi.getServerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerCertificateApi.GetServerCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServerCertificates(request: ServerCertificateApi.ListServerCertificatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServerCertificateApi.ListServerCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list. You can paginate the results using the MaxItems and Marker parameters. For more information about working with server certificates, see Working with server certificates in the IAM User Guide. This topic also includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a servercertificate, see GetServerCertificate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverCertificateApi.listServerCertificates({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ServerCertificateApi.ListServerCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverCertificateApi.listServerCertificates({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListServerCertificatesRequest](src/models/action-list-server-certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverCertificateApi.listServerCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerCertificateApi.ListServerCertificatesError](src/resources/server-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverCertificateApi.listServerCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerCertificateApi.ListServerCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagServerCertificate(request: ServerCertificateApi.TagServerCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServerCertificateApi.TagServerCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an IAM server certificate. If a tag with the same key name already exists, then that tag is overwritten with the new value. For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don't use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, Working with server certificates in the IAM User Guide. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM user-based and resource-based policies. You can use tags to restrict access to only a server certificate that has a specified tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. Cost allocation - Use tags to hel

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverCertificateApi.tagServerCertificate({
    body2: {
      serverCertificateName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServerCertificateApi.TagServerCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverCertificateApi
  .tagServerCertificate({
    body2: {
      serverCertificateName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagServerCertificateRequest](src/models/action-tag-server-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverCertificateApi.tagServerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerCertificateApi.TagServerCertificateError](src/resources/server-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverCertificateApi.tagServerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerCertificateApi.TagServerCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagServerCertificate(request: ServerCertificateApi.UntagServerCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServerCertificateApi.UntagServerCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the IAM server certificate. For more information about tagging, see Tagging IAM resources in the IAM User Guide. For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don't use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, Working with server certificates in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverCertificateApi.untagServerCertificate({
    body2: { serverCertificateName: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServerCertificateApi.UntagServerCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverCertificateApi
  .untagServerCertificate({
    body2: { serverCertificateName: "some example string", tagKeys: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagServerCertificateRequest](src/models/action-untag-server-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverCertificateApi.untagServerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerCertificateApi.UntagServerCertificateError](src/resources/server-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverCertificateApi.untagServerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerCertificateApi.UntagServerCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServerCertificate(request: ServerCertificateApi.UpdateServerCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServerCertificateApi.UpdateServerCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name and/or the path of the specified server certificate stored in IAM. For more information about working with server certificates, see Working with server certificates in the IAM User Guide. This topic also includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM. You should understand the implications of changing a server certificate's path or name. For more information, see Renaming a server certificate in the IAM User Guide. The person making the request (the principal), must have permission to change the server certificate with the old name and the new name. For example, to change the certificate named ProductionCert to ProdCert, the principal must have a policy that allows them to update both certificates. If the principal has permission to update the ProductionCert group, but not the ProdCert certificate, then the update fails. For more information about permissions, see Access management in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serverCertificateApi.updateServerCertificate({
    body2: { serverCertificateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServerCertificateApi.UpdateServerCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serverCertificateApi
  .updateServerCertificate({ body2: { serverCertificateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateServerCertificateRequest](src/models/action-update-server-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serverCertificateApi.updateServerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServerCertificateApi.UpdateServerCertificateError](src/resources/server-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serverCertificateApi.updateServerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServerCertificateApi.UpdateServerCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ServiceLastAccessedDetail

> Source: [ServiceLastAccessedDetail](src/resources/service-last-accessed-detail.ts)

<details>
<summary><code>generateServiceLastAccessedDetails(request: ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a report that includes details about when an IAM resource (user, group, role, or policy) was last used in an attempt to access Amazon Web Services services. Recent activity usually appears within four hours. IAM reports activity for at least the last 400 days, or less if your Region began supporting this feature within the last year. For more information, see Regions where data is tracked. For more information about services and actions for which action last accessed information is displayed, see IAM action last accessed information services and actions. The service last accessed data includes all attempts to access an Amazon Web Services API, not just the successful ones. This includes all attempts that were made using the Amazon Web Services Management Console, the Amazon Web Services API through any of the SDKs, or any of the command line tools. An unexpected entry in the service last accessed data does not mean that your account has been compromised, because the request might have been denied. Refer to your CloudTrail logs as the authoritative source for information about all API calls and whether they were successful or denied access. For more information, see Loggin

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceLastAccessedDetail.generateServiceLastAccessedDetails({
    body2: { arn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceLastAccessedDetail
  .generateServiceLastAccessedDetails({ body2: { arn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGenerateServiceLastAccessedDetailsRequest](src/models/action-generate-service-last-accessed-details-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceLastAccessedDetail.generateServiceLastAccessedDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError](src/resources/service-last-accessed-detail.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceLastAccessedDetail.generateServiceLastAccessedDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceLastAccessedDetail.GenerateServiceLastAccessedDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceLastAccessedDetails(request: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a service last accessed report that was created using the GenerateServiceLastAccessedDetails operation. You can use the JobId parameter in GetServiceLastAccessedDetails to retrieve the status of your report job. When the report is complete, you can retrieve the generated report. The report includes a list of Amazon Web Services services that the resource (user, group, role, or managed policy) can access. Service last accessed data does not use other policy types when determining whether a resource could access a service. These other policy types include resource-based policies, access control lists, Organizations policies, IAM permissions boundaries, and STS assume role policies. It only applies permissions policy logic. For more about the evaluation of policy types, see Evaluating policies in the IAM User Guide. For each service that the resource could access using permissions policies, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, the GetServiceLastAccessedDetails operation returns the reason that it failed. Th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceLastAccessedDetail.getServiceLastAccessedDetails({
    body2: { jobId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceLastAccessedDetail
  .getServiceLastAccessedDetails({ body2: { jobId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetServiceLastAccessedDetailsRequest](src/models/action-get-service-last-accessed-details-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceLastAccessedDetail.getServiceLastAccessedDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError](src/resources/service-last-accessed-detail.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceLastAccessedDetail.getServiceLastAccessedDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceLastAccessedDetailsWithEntities(request: ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

After you generate a group or policy report using the GenerateServiceLastAccessedDetails operation, you can use the JobId parameter in GetServiceLastAccessedDetailsWithEntities. This operation retrieves the status of your report job and a list of entities that could have used group or policy permissions to access the specified service. Group – For a group report, this operation returns a list of users in the group that could have used the group’s policies in an attempt to access the service. Policy – For a policy report, this operation returns a list of entities (users or roles) that could have used the policy in an attempt to access the service. You can also use this operation for user or role reports to retrieve details about those entities. If the operation fails, the GetServiceLastAccessedDetailsWithEntities operation returns the reason that it failed. By default, the list of associated entities is sorted by date, with the most recent access listed first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceLastAccessedDetail.getServiceLastAccessedDetailsWithEntities({
    body2: { jobId: "some example string", serviceNamespace: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceLastAccessedDetail
  .getServiceLastAccessedDetailsWithEntities({
    body2: { jobId: "some example string", serviceNamespace: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetServiceLastAccessedDetailsWithEntitiesRequest](src/models/action-get-service-last-accessed-details-with-entities-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceLastAccessedDetail.getServiceLastAccessedDetailsWithEntities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError](src/resources/service-last-accessed-detail.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceLastAccessedDetail.getServiceLastAccessedDetailsWithEntities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceLastAccessedDetail.GetServiceLastAccessedDetailsWithEntitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ServiceSpecificCredentialApi

> Source: [ServiceSpecificCredentialApi](src/resources/service-specific-credential-api.ts)

<details>
<summary><code>createServiceSpecificCredential(request: ServiceSpecificCredentialApi.CreateServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceSpecificCredentialApi.CreateServiceSpecificCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a set of credentials consisting of a user name and password that can be used to access the service specified in the request. These credentials are generated by IAM, and can be used only for the specified service. You can have a maximum of two sets of service-specific credentials for each supported service per user. You can reset the password to a new service-generated value by calling ResetServiceSpecificCredential. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: For service-specific credentials with CodeCommit, refer to IAM credentials for CodeCommit: Git credentials, SSH keys, and Amazon Web Services access keys in the IAM User Guide. For service-specific credentials with Amazon Keyspaces (for Apache Cassandra), refer to Use IAM with Amazon Keyspaces (for Apache Cassandra) in the IAM User Guide. For services that support long-term API keys, refer to API keys for Amazon Web Services services in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceSpecificCredentialApi.createServiceSpecificCredential({
    body2: { userName: "some example string", serviceName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceSpecificCredentialApi.CreateServiceSpecificCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceSpecificCredentialApi
  .createServiceSpecificCredential({
    body2: { userName: "some example string", serviceName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateServiceSpecificCredentialRequest](src/models/action-create-service-specific-credential-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceSpecificCredentialApi.createServiceSpecificCredential(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceSpecificCredentialApi.CreateServiceSpecificCredentialError](src/resources/service-specific-credential-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceSpecificCredentialApi.createServiceSpecificCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceSpecificCredentialApi.CreateServiceSpecificCredentialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteServiceSpecificCredential(request: ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified service-specific credential.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceSpecificCredentialApi.deleteServiceSpecificCredential({
    body2: { serviceSpecificCredentialId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceSpecificCredentialApi
  .deleteServiceSpecificCredential({ body2: { serviceSpecificCredentialId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteServiceSpecificCredentialRequest](src/models/action-delete-service-specific-credential-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceSpecificCredentialApi.deleteServiceSpecificCredential(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialError](src/resources/service-specific-credential-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceSpecificCredentialApi.deleteServiceSpecificCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceSpecificCredentialApi.DeleteServiceSpecificCredentialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServiceSpecificCredentials(request: ServiceSpecificCredentialApi.ListServiceSpecificCredentialsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceSpecificCredentialApi.ListServiceSpecificCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, refer to the following docs: For service-specific credentials with CodeCommit, refer to IAM credentials for CodeCommit: Git credentials, SSH keys, and Amazon Web Services access keys in the IAM User Guide. For service-specific credentials with Amazon Keyspaces (for Apache Cassandra), refer to Use IAM with Amazon Keyspaces (for Apache Cassandra) in the IAM User Guide. For services that support long-term API keys, refer to API keys for Amazon Web Services services in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceSpecificCredentialApi.listServiceSpecificCredentials({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ServiceSpecificCredentialApi.ListServiceSpecificCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceSpecificCredentialApi
  .listServiceSpecificCredentials({ body2: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListServiceSpecificCredentialsRequest](src/models/action-list-service-specific-credentials-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceSpecificCredentialApi.listServiceSpecificCredentials(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceSpecificCredentialApi.ListServiceSpecificCredentialsError](src/resources/service-specific-credential-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceSpecificCredentialApi.listServiceSpecificCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceSpecificCredentialApi.ListServiceSpecificCredentialsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetServiceSpecificCredential(request: ServiceSpecificCredentialApi.ResetServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceSpecificCredentialApi.ResetServiceSpecificCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceSpecificCredentialApi.resetServiceSpecificCredential({
    body2: { serviceSpecificCredentialId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceSpecificCredentialApi.ResetServiceSpecificCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceSpecificCredentialApi
  .resetServiceSpecificCredential({ body2: { serviceSpecificCredentialId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionResetServiceSpecificCredentialRequest](src/models/action-reset-service-specific-credential-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceSpecificCredentialApi.resetServiceSpecificCredential(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceSpecificCredentialApi.ResetServiceSpecificCredentialError](src/resources/service-specific-credential-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceSpecificCredentialApi.resetServiceSpecificCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceSpecificCredentialApi.ResetServiceSpecificCredentialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateServiceSpecificCredential(request: ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the status of a service-specific credential to Active or Inactive. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceSpecificCredentialApi.updateServiceSpecificCredential({
    body2: { serviceSpecificCredentialId: "some example string", status: StatusVariantFsloml.Active },
  });
} catch (err) {
  // TODO: Handle 'err' of type ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceSpecificCredentialApi
  .updateServiceSpecificCredential({
    body2: { serviceSpecificCredentialId: "some example string", status: StatusVariantFsloml.Active },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateServiceSpecificCredentialRequest](src/models/action-update-service-specific-credential-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceSpecificCredentialApi.updateServiceSpecificCredential(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialError](src/resources/service-specific-credential-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceSpecificCredentialApi.updateServiceSpecificCredential(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ServiceSpecificCredentialApi.UpdateServiceSpecificCredentialError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SigningCertificateApi

> Source: [SigningCertificateApi](src/resources/signing-certificate-api.ts)

<details>
<summary><code>deleteSigningCertificate(request: SigningCertificateApi.DeleteSigningCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SigningCertificateApi.DeleteSigningCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a signing certificate associated with the specified IAM user. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated IAM users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.signingCertificateApi.deleteSigningCertificate({
    body2: { certificateId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type SigningCertificateApi.DeleteSigningCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signingCertificateApi
  .deleteSigningCertificate({ body2: { certificateId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteSigningCertificateRequest](src/models/action-delete-signing-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signingCertificateApi.deleteSigningCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SigningCertificateApi.DeleteSigningCertificateError](src/resources/signing-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signingCertificateApi.deleteSigningCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SigningCertificateApi.DeleteSigningCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSigningCertificates(request: SigningCertificateApi.ListSigningCertificatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SigningCertificateApi.ListSigningCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the signing certificates associated with the specified IAM user. If none exists, the operation returns an empty list. Although each user is limited to a small number of signing certificates, you can still paginate the results using the MaxItems and Marker parameters. If the UserName field is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request for this operation. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.signingCertificateApi.listSigningCertificates({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type SigningCertificateApi.ListSigningCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signingCertificateApi.listSigningCertificates({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListSigningCertificatesRequest](src/models/action-list-signing-certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signingCertificateApi.listSigningCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SigningCertificateApi.ListSigningCertificatesError](src/resources/signing-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signingCertificateApi.listSigningCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SigningCertificateApi.ListSigningCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSigningCertificate(request: SigningCertificateApi.UpdateSigningCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SigningCertificateApi.UpdateSigningCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow. If the UserName field is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.signingCertificateApi.updateSigningCertificate({
    body2: { certificateId: "some example string", status: StatusVariantTpbctm.Active },
  });
} catch (err) {
  // TODO: Handle 'err' of type SigningCertificateApi.UpdateSigningCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signingCertificateApi
  .updateSigningCertificate({
    body2: { certificateId: "some example string", status: StatusVariantTpbctm.Active },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateSigningCertificateRequest](src/models/action-update-signing-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signingCertificateApi.updateSigningCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SigningCertificateApi.UpdateSigningCertificateError](src/resources/signing-certificate-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signingCertificateApi.updateSigningCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SigningCertificateApi.UpdateSigningCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SshPublicKeyApi

> Source: [SshPublicKeyApi](src/resources/ssh-public-key-api.ts)

<details>
<summary><code>deleteSshPublicKey(request: SshPublicKeyApi.DeleteSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SshPublicKeyApi.DeleteSshPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified SSH public key. The SSH public key deleted by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sshPublicKeyApi.deleteSshPublicKey({
    body2: { userName: "some example string", sshPublicKeyId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type SshPublicKeyApi.DeleteSshPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sshPublicKeyApi
  .deleteSshPublicKey({ body2: { userName: "some example string", sshPublicKeyId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteSshPublicKeyRequest](src/models/action-delete-ssh-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sshPublicKeyApi.deleteSshPublicKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SshPublicKeyApi.DeleteSshPublicKeyError](src/resources/ssh-public-key-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sshPublicKeyApi.deleteSshPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SshPublicKeyApi.DeleteSshPublicKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSshPublicKey(request: SshPublicKeyApi.GetSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SshPublicKeyApi.GetSshPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified SSH public key, including metadata about the key. The SSH public key retrieved by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sshPublicKeyApi.getSshPublicKey({
    body2: { userName: "some example string", sshPublicKeyId: "some example string", encoding: Encoding.Ssh },
  });
} catch (err) {
  // TODO: Handle 'err' of type SshPublicKeyApi.GetSshPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sshPublicKeyApi
  .getSshPublicKey({
    body2: { userName: "some example string", sshPublicKeyId: "some example string", encoding: Encoding.Ssh },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetSshPublicKeyRequest](src/models/action-get-ssh-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sshPublicKeyApi.getSshPublicKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SshPublicKeyApi.GetSshPublicKeyError](src/resources/ssh-public-key-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sshPublicKeyApi.getSshPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SshPublicKeyApi.GetSshPublicKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSshPublicKeys(request: SshPublicKeyApi.ListSshPublicKeysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SshPublicKeyApi.ListSshPublicKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the SSH public keys associated with the specified IAM user. If none exists, the operation returns an empty list. The SSH public keys returned by this operation are used only for authenticating the IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide. Although each user is limited to a small number of keys, you can still paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sshPublicKeyApi.listSshPublicKeys({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type SshPublicKeyApi.ListSshPublicKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sshPublicKeyApi.listSshPublicKeys({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListSshPublicKeysRequest](src/models/action-list-ssh-public-keys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sshPublicKeyApi.listSshPublicKeys(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SshPublicKeyApi.ListSshPublicKeysError](src/resources/ssh-public-key-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sshPublicKeyApi.listSshPublicKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SshPublicKeyApi.ListSshPublicKeysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSshPublicKey(request: SshPublicKeyApi.UpdateSshPublicKeyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SshPublicKeyApi.UpdateSshPublicKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the status of an IAM user's SSH public key to active or inactive. SSH public keys that are inactive cannot be used for authentication. This operation can be used to disable a user's SSH public key as part of a key rotation work flow. The SSH public key affected by this operation is used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see Set up CodeCommit for SSH connections in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sshPublicKeyApi.updateSshPublicKey({
    body2: {
      userName: "some example string",
      sshPublicKeyId: "some example string",
      status: StatusVariantJnmtou.Active,
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type SshPublicKeyApi.UpdateSshPublicKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sshPublicKeyApi
  .updateSshPublicKey({
    body2: {
      userName: "some example string",
      sshPublicKeyId: "some example string",
      status: StatusVariantJnmtou.Active,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateSshPublicKeyRequest](src/models/action-update-ssh-public-key-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sshPublicKeyApi.updateSshPublicKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SshPublicKeyApi.UpdateSshPublicKeyError](src/resources/ssh-public-key-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sshPublicKeyApi.updateSshPublicKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SshPublicKeyApi.UpdateSshPublicKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Trustanchor

> Source: [Trustanchor](src/resources/trustanchor.ts)

<details>
<summary><code>createTrustAnchor2(request?: Trustanchor.CreateTrustAnchor2Request, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Trustanchor.CreateTrustAnchor2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a trust anchor to establish trust between IAM Roles Anywhere and your certificate authority (CA). You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. Required permissions: rolesanywhere:CreateTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustanchor.createTrustAnchor2();
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustanchor.CreateTrustAnchor2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustanchor.createTrustAnchor2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TrustanchorsRequest](src/models/trustanchors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustanchor.createTrustAnchor2(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Trustanchor.CreateTrustAnchor2Error](src/resources/trustanchor.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustanchor.createTrustAnchor2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Trustanchor.CreateTrustAnchor2Error&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTrustAnchor(request: Trustanchor.DeleteTrustAnchorRequest, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Trustanchor.DeleteTrustAnchorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a trust anchor. Required permissions: rolesanywhere:DeleteTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustanchor.deleteTrustAnchor({ trustAnchorId: "some example string" });
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustanchor.DeleteTrustAnchorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustanchor
  .deleteTrustAnchor({ trustAnchorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trustAnchorId</code> | <code>string</code> | The unique identifier of the trust anchor. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustanchor.deleteTrustAnchor(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Trustanchor.DeleteTrustAnchorError](src/resources/trustanchor.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustanchor.deleteTrustAnchor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Trustanchor.DeleteTrustAnchorError&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustAnchor(request: Trustanchor.GetTrustAnchorRequest, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Trustanchor.GetTrustAnchorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a trust anchor. Required permissions: rolesanywhere:GetTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustanchor.getTrustAnchor({ trustAnchorId: "some example string" });
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustanchor.GetTrustAnchorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustanchor
  .getTrustAnchor({ trustAnchorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trustAnchorId</code> | <code>string</code> | The unique identifier of the trust anchor. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustanchor.getTrustAnchor(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Trustanchor.GetTrustAnchorError](src/resources/trustanchor.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustanchor.getTrustAnchor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Trustanchor.GetTrustAnchorError&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTrustAnchors2(request?: Trustanchor.ListTrustAnchors2Request, options?: RequestOptions): ApiPromise&lt;ListTrustAnchorsResponse, Trustanchor.ListTrustAnchors2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the trust anchors in the authenticated account and Amazon Web Services Region. Required permissions: rolesanywhere:ListTrustAnchors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustanchor.listTrustAnchors2();
  // TODO: Handle 'response' of type ListTrustAnchorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustanchor.ListTrustAnchors2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustanchor.listTrustAnchors2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTrustAnchorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results, make the request again with this value. |
| <code>pageSize?</code> | <code>number</code> | The number of resources in the paginated list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustanchor.listTrustAnchors2(request)`

- **OnSuccess**: <code>[ListTrustAnchorsResponse](src/models/list-trust-anchors-response.ts)</code>
- **OnError**: throws <code>[Trustanchor.ListTrustAnchors2Error](src/resources/trustanchor.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustanchor.listTrustAnchors2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTrustAnchorsResponse, Trustanchor.ListTrustAnchors2Error&gt;</code>, with `result.value` of type <code>[ListTrustAnchorsResponse](src/models/list-trust-anchors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTrustAnchor(request: Trustanchor.UpdateTrustAnchorRequest, options?: RequestOptions): ApiPromise&lt;TrustAnchorDetailResponse, Trustanchor.UpdateTrustAnchorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a trust anchor. You establish trust between IAM Roles Anywhere and your certificate authority (CA) by configuring a trust anchor. You can define a trust anchor as a reference to an Private Certificate Authority (Private CA) or by uploading a CA certificate. Your Amazon Web Services workloads can authenticate with the trust anchor using certificates issued by the CA in exchange for temporary Amazon Web Services credentials. Required permissions: rolesanywhere:UpdateTrustAnchor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustanchor.updateTrustAnchor({ trustAnchorId: "some example string" });
  // TODO: Handle 'response' of type TrustAnchorDetailResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustanchor.UpdateTrustAnchorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustanchor
  .updateTrustAnchor({ trustAnchorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustAnchorDetailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trustAnchorId</code> | <code>string</code> | The unique identifier of the trust anchor. |
| <code>body?</code> | <code>[TrustanchorRequest](src/models/trustanchor-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustanchor.updateTrustAnchor(request)`

- **OnSuccess**: <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: throws <code>[Trustanchor.UpdateTrustAnchorError](src/resources/trustanchor.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustanchor.updateTrustAnchor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustAnchorDetailResponse, Trustanchor.UpdateTrustAnchorError&gt;</code>, with `result.value` of type <code>[TrustAnchorDetailResponse](src/models/trust-anchor-detail-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UserPolicy

> Source: [UserPolicy](src/resources/user-policy.ts)

<details>
<summary><code>attachUserPolicy2(request: UserPolicy.AttachUserPolicy2Request, options?: RequestOptions): ApiPromise&lt;undefined, UserPolicy.AttachUserPolicy2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches the specified managed policy to the specified user. You use this operation to attach a managed policy to a user. To embed an inline policy in a user, use PutUserPolicy . As a best practice, you can validate your IAM policies. To learn more, see Validating IAM policies in the IAM User Guide. For more information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPolicy.attachUserPolicy2({
    body2: { userName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPolicy.AttachUserPolicy2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPolicy
  .attachUserPolicy2({ body2: { userName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAttachUserPolicyRequest](src/models/action-attach-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPolicy.attachUserPolicy2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPolicy.AttachUserPolicy2Error](src/resources/user-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPolicy.attachUserPolicy2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPolicy.AttachUserPolicy2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUserPolicy(request: UserPolicy.DeleteUserPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPolicy.DeleteUserPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified inline policy that is embedded in the specified IAM user. A user can also have managed policies attached to it. To detach a managed policy from a user, use DetachUserPolicy. For more information about policies, refer to Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPolicy.deleteUserPolicy({
    body2: { userName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPolicy.DeleteUserPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPolicy
  .deleteUserPolicy({ body2: { userName: "some example string", policyName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteUserPolicyRequest](src/models/action-delete-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPolicy.deleteUserPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPolicy.DeleteUserPolicyError](src/resources/user-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPolicy.deleteUserPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPolicy.DeleteUserPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachUserPolicy2(request: UserPolicy.DetachUserPolicy2Request, options?: RequestOptions): ApiPromise&lt;undefined, UserPolicy.DetachUserPolicy2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified managed policy from the specified user. A user can also have inline policies embedded with it. To delete an inline policy, use DeleteUserPolicy. For information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPolicy.detachUserPolicy2({
    body2: { userName: "some example string", policyArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPolicy.DetachUserPolicy2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPolicy
  .detachUserPolicy2({ body2: { userName: "some example string", policyArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetachUserPolicyRequest](src/models/action-detach-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPolicy.detachUserPolicy2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPolicy.DetachUserPolicy2Error](src/resources/user-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPolicy.detachUserPolicy2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPolicy.DetachUserPolicy2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserPolicy(request: UserPolicy.GetUserPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPolicy.GetUserPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified inline policy document that is embedded in the specified IAM user. Policies returned by this operation are URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert the policy back to plain JSON text. For example, if you use Java, you can use the decode method of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding automatically. An IAM user can also have managed policies attached to it. To retrieve a managed policy document that is attached to a user, use GetPolicy to determine the policy's default version. Then use GetPolicyVersion to retrieve the policy document. For more information about policies, see Managed policies and inline policies in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPolicy.getUserPolicy({
    body2: { userName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPolicy.GetUserPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPolicy
  .getUserPolicy({ body2: { userName: "some example string", policyName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetUserPolicyRequest](src/models/action-get-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPolicy.getUserPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPolicy.GetUserPolicyError](src/resources/user-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPolicy.getUserPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPolicy.GetUserPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUserPolicies(request: UserPolicy.ListUserPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPolicy.ListUserPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the names of the inline policies embedded in the specified IAM user. An IAM user can also have managed policies attached to it. To list the managed policies that are attached to a user, use ListAttachedUserPolicies. For more information about policies, see Managed policies and inline policies in the IAM User Guide. You can paginate the results using the MaxItems and Marker parameters. If there are no inline policies embedded with the specified user, the operation returns an empty list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPolicy.listUserPolicies({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type UserPolicy.ListUserPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPolicy
  .listUserPolicies({ body2: { userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListUserPoliciesRequest](src/models/action-list-user-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPolicy.listUserPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPolicy.ListUserPoliciesError](src/resources/user-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPolicy.listUserPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPolicy.ListUserPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putUserPolicy(request: UserPolicy.PutUserPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, UserPolicy.PutUserPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates an inline policy document that is embedded in the specified IAM user. An IAM user can also have a managed policy attached to it. To attach a managed policy to a user, use AttachUserPolicy . To create a new managed policy, use CreatePolicy . For information about policies, see Managed policies and inline policies in the IAM User Guide. For information about the maximum number of inline policies that you can embed in a user, see IAM and STS quotas in the IAM User Guide. Because policy documents can be large, you should use POST rather than GET when calling PutUserPolicy. For general information about using the Query API with IAM, see Making query requests in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.userPolicy.putUserPolicy({
    body2: {
      userName: "some example string",
      policyName: "some example string",
      policyDocument: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type UserPolicy.PutUserPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.userPolicy
  .putUserPolicy({
    body2: {
      userName: "some example string",
      policyName: "some example string",
      policyDocument: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPutUserPolicyRequest](src/models/action-put-user-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.userPolicy.putUserPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[UserPolicy.PutUserPolicyError](src/resources/user-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.userPolicy.putUserPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, UserPolicy.PutUserPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Users

> Source: [Users](src/resources/users.ts)

<details>
<summary><code>addUserToGroup2(request: Users.AddUserToGroup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Users.AddUserToGroup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified user to the specified group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.addUserToGroup2({
    body2: { groupName: "some example string", userName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Users.AddUserToGroup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .addUserToGroup2({ body2: { groupName: "some example string", userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddUserToGroupRequest](src/models/action-add-user-to-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.addUserToGroup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.AddUserToGroup2Error](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.addUserToGroup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.AddUserToGroup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUser(request: Users.CreateUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.CreateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new IAM user for your Amazon Web Services account. For information about quotas for the number of IAM users you can create, see IAM and STS quotas in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.createUser({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Users.CreateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.createUser({ body2: { userName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateUserRequest](src/models/action-create-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.createUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.CreateUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.createUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.CreateUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUser(request: Users.DeleteUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.DeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified IAM user. Unlike the Amazon Web Services Management Console, when you delete a user programmatically, you must delete the items attached to the user manually, or the deletion fails. For more information, see Deleting an IAM user. Before attempting to delete a user, remove the following items: Password (DeleteLoginProfile) Access keys (DeleteAccessKey) Signing certificate (DeleteSigningCertificate) SSH public key (DeleteSSHPublicKey) Git credentials (DeleteServiceSpecificCredential) Multi-factor authentication (MFA) device (DeactivateMFADevice, DeleteVirtualMFADevice) Inline policies (DeleteUserPolicy) Attached managed policies (DetachUserPolicy) Group memberships (RemoveUserFromGroup)

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.deleteUser({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Users.DeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.deleteUser({ body2: { userName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteUserRequest](src/models/action-delete-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.deleteUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.DeleteUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.deleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.DeleteUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUser(request: Users.GetUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.GetUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified IAM user, including the user's creation date, path, unique ID, and ARN. If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID used to sign the request to this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.getUser({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Users.GetUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.getUser({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetUserRequest](src/models/action-get-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.getUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.GetUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.getUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.GetUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUsers(request: Users.ListUsersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.ListUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IAM users that have the specified path prefix. If no path prefix is specified, the operation returns all users in the Amazon Web Services account. If there are none, the operation returns an empty list. IAM resource-listing operations return a subset of the available attributes for the resource. This operation does not return the following attributes, even though they are an attribute of the returned object: PermissionsBoundary Tags To view all of the information for a user, see GetUser. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.listUsers({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Users.ListUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.listUsers({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListUsersRequest](src/models/action-list-users-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.listUsers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.ListUsersError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.listUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.ListUsersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeUserFromGroup2(request: Users.RemoveUserFromGroup2Request, options?: RequestOptions): ApiPromise&lt;undefined, Users.RemoveUserFromGroup2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified user from the specified group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.removeUserFromGroup2({
    body2: { groupName: "some example string", userName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Users.RemoveUserFromGroup2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .removeUserFromGroup2({ body2: { groupName: "some example string", userName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveUserFromGroupRequest](src/models/action-remove-user-from-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.removeUserFromGroup2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.RemoveUserFromGroup2Error](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.removeUserFromGroup2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.RemoveUserFromGroup2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagUser(request: Users.TagUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.TagUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to an IAM user. If a tag with the same key name already exists, then that tag is overwritten with the new value. A tag consists of a key name and an associated value. By assigning tags to your resources, you can do the following: Administrative grouping and discovery - Attach tags to resources to aid in organization and search. For example, you could search for all resources with the key name Project and the value MyImportantProject. Or search for all resources with the key name Cost Center and the value 41200. Access control - Include tags in IAM identity-based and resource-based policies. You can use tags to restrict access to only an IAM requesting user that has a specified tag attached. You can also restrict access to only those resources that have a certain tag attached. For examples of policies that show how to use tags to control access, see Control access using IAM tags in the IAM User Guide. Cost allocation - Use tags to help track which individuals and teams are using which Amazon Web Services resources. If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and the resource is not created

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.tagUser({
    body2: {
      userName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Users.TagUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .tagUser({
    body2: {
      userName: "some example string",
      tags: [{ key: "some example string", value: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTagUserRequest](src/models/action-tag-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.tagUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.TagUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.tagUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.TagUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagUser(request: Users.UntagUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.UntagUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the user. For more information about tagging, see Tagging IAM resources in the IAM User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.untagUser({
    body2: { userName: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Users.UntagUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .untagUser({ body2: { userName: "some example string", tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUntagUserRequest](src/models/action-untag-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.untagUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.UntagUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.untagUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.UntagUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUser(request: Users.UpdateUserRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Users.UpdateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name and/or the path of the specified IAM user. You should understand the implications of changing an IAM user's path or name. For more information, see Renaming an IAM user and Renaming an IAM group in the IAM User Guide. To change a user name, the requester must have appropriate permissions on both the source object and the target object. For example, to change Bob to Robert, the entity making the request must have permission on Bob and Robert, or must have permission on all (*). For more information about permissions, see Permissions and policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.users.updateUser({ body2: { userName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Users.UpdateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.updateUser({ body2: { userName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateUserRequest](src/models/action-update-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.updateUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Users.UpdateUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.updateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Users.UpdateUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VirtualMfaDeviceApi

> Source: [VirtualMfaDeviceApi](src/resources/virtual-mfa-device-api.ts)

<details>
<summary><code>createVirtualMfaDevice(request: VirtualMfaDeviceApi.CreateVirtualMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VirtualMfaDeviceApi.CreateVirtualMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use EnableMFADevice to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see Using a virtual MFA device in the IAM User Guide. For information about the maximum number of MFA devices you can create, see IAM and STS quotas in the IAM User Guide. The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.virtualMfaDeviceApi.createVirtualMfaDevice({
    body2: { virtualMfaDeviceName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type VirtualMfaDeviceApi.CreateVirtualMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualMfaDeviceApi
  .createVirtualMfaDevice({ body2: { virtualMfaDeviceName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateVirtualMfaDeviceRequest](src/models/action-create-virtual-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualMfaDeviceApi.createVirtualMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VirtualMfaDeviceApi.CreateVirtualMfaDeviceError](src/resources/virtual-mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualMfaDeviceApi.createVirtualMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VirtualMfaDeviceApi.CreateVirtualMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVirtualMfaDevice(request: VirtualMfaDeviceApi.DeleteVirtualMfaDeviceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a virtual MFA device. You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see DeactivateMFADevice.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.virtualMfaDeviceApi.deleteVirtualMfaDevice({ body2: { serialNumber: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualMfaDeviceApi
  .deleteVirtualMfaDevice({ body2: { serialNumber: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteVirtualMfaDeviceRequest](src/models/action-delete-virtual-mfa-device-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualMfaDeviceApi.deleteVirtualMfaDevice(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError](src/resources/virtual-mfa-device-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualMfaDeviceApi.deleteVirtualMfaDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VirtualMfaDeviceApi.DeleteVirtualMfaDeviceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVirtualMfaDevices(request: VirtualMfaDeviceApi.ListVirtualMfaDevicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the virtual MFA devices defined in the Amazon Web Services account by assignment status. If you do not specify an assignment status, the operation returns a list of all virtual MFA devices. Assignment status can be Assigned, Unassigned, or Any. IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view tag information for a virtual MFA device, see ListMFADeviceTags. You can paginate the results using the MaxItems and Marker parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.virtualMfaDeviceApi.listVirtualMfaDevices({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualMfaDeviceApi.listVirtualMfaDevices({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListVirtualMfaDevicesRequest](src/models/action-list-virtual-mfa-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualMfaDeviceApi.listVirtualMfaDevices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.virtualMfaDeviceApi.listVirtualMfaDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIamError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

