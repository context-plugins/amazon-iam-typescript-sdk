import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessKeys } from "./resources/access-keys.js";
import { AccountPasswordPolicy } from "./resources/account-password-policy.js";
import { Crl } from "./resources/crl.js";
import { DelegationRequestApi } from "./resources/delegation-request-api.js";
import { Disable } from "./resources/disable.js";
import { Enable } from "./resources/enable.js";
import { GroupPolicy } from "./resources/group-policy.js";
import { Groups } from "./resources/groups.js";
import { InstanceProfileApi } from "./resources/instance-profile-api.js";
import { LoginProfileApi } from "./resources/login-profile-api.js";
import { MfaDeviceApi } from "./resources/mfa-device-api.js";
import { OpenIdConnectProvider } from "./resources/open-id-connect-provider.js";
import { Operations } from "./resources/operations.js";
import { Policies } from "./resources/policies.js";
import { PolicyVersionApi } from "./resources/policy-version-api.js";
import { Profile } from "./resources/profile.js";
import { RolePolicy } from "./resources/role-policy.js";
import { Roles } from "./resources/roles.js";
import { SamlProvider } from "./resources/saml-provider.js";
import { ServerCertificateApi } from "./resources/server-certificate-api.js";
import { ServiceLastAccessedDetail } from "./resources/service-last-accessed-detail.js";
import { ServiceSpecificCredentialApi } from "./resources/service-specific-credential-api.js";
import { SigningCertificateApi } from "./resources/signing-certificate-api.js";
import { SshPublicKeyApi } from "./resources/ssh-public-key-api.js";
import { Trustanchor } from "./resources/trustanchor.js";
import { UserPolicy } from "./resources/user-policy.js";
import { Users } from "./resources/users.js";
import { VirtualMfaDeviceApi } from "./resources/virtual-mfa-device-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Identity and Access Management. 4
 * operation(s).
 */
export class AmazonIamClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessKeys?: AccessKeys;
  #accountPasswordPolicy?: AccountPasswordPolicy;
  #crl?: Crl;
  #delegationRequestApi?: DelegationRequestApi;
  #disable?: Disable;
  #enable?: Enable;
  #groupPolicy?: GroupPolicy;
  #groups?: Groups;
  #instanceProfileApi?: InstanceProfileApi;
  #loginProfileApi?: LoginProfileApi;
  #mfaDeviceApi?: MfaDeviceApi;
  #openIdConnectProvider?: OpenIdConnectProvider;
  #operations?: Operations;
  #policies?: Policies;
  #policyVersionApi?: PolicyVersionApi;
  #profile?: Profile;
  #rolePolicy?: RolePolicy;
  #roles?: Roles;
  #samlProvider?: SamlProvider;
  #serverCertificateApi?: ServerCertificateApi;
  #serviceLastAccessedDetail?: ServiceLastAccessedDetail;
  #serviceSpecificCredentialApi?: ServiceSpecificCredentialApi;
  #signingCertificateApi?: SigningCertificateApi;
  #sshPublicKeyApi?: SshPublicKeyApi;
  #trustanchor?: Trustanchor;
  #userPolicy?: UserPolicy;
  #users?: Users;
  #virtualMfaDeviceApi?: VirtualMfaDeviceApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IAM_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIamClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessKeys(): AccessKeys {
    return (this.#accessKeys ??= new AccessKeys(this.#rawClient, this.#servers, this.#auth));
  }

  get accountPasswordPolicy(): AccountPasswordPolicy {
    return (this.#accountPasswordPolicy ??= new AccountPasswordPolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get crl(): Crl {
    return (this.#crl ??= new Crl(this.#rawClient, this.#servers, this.#auth));
  }

  get delegationRequestApi(): DelegationRequestApi {
    return (this.#delegationRequestApi ??= new DelegationRequestApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get disable(): Disable {
    return (this.#disable ??= new Disable(this.#rawClient, this.#servers, this.#auth));
  }

  get enable(): Enable {
    return (this.#enable ??= new Enable(this.#rawClient, this.#servers, this.#auth));
  }

  get groupPolicy(): GroupPolicy {
    return (this.#groupPolicy ??= new GroupPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get groups(): Groups {
    return (this.#groups ??= new Groups(this.#rawClient, this.#servers, this.#auth));
  }

  get instanceProfileApi(): InstanceProfileApi {
    return (this.#instanceProfileApi ??= new InstanceProfileApi(this.#rawClient, this.#servers, this.#auth));
  }

  get loginProfileApi(): LoginProfileApi {
    return (this.#loginProfileApi ??= new LoginProfileApi(this.#rawClient, this.#servers, this.#auth));
  }

  get mfaDeviceApi(): MfaDeviceApi {
    return (this.#mfaDeviceApi ??= new MfaDeviceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get openIdConnectProvider(): OpenIdConnectProvider {
    return (this.#openIdConnectProvider ??= new OpenIdConnectProvider(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policies(): Policies {
    return (this.#policies ??= new Policies(this.#rawClient, this.#servers, this.#auth));
  }

  get policyVersionApi(): PolicyVersionApi {
    return (this.#policyVersionApi ??= new PolicyVersionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get profile(): Profile {
    return (this.#profile ??= new Profile(this.#rawClient, this.#servers, this.#auth));
  }

  get rolePolicy(): RolePolicy {
    return (this.#rolePolicy ??= new RolePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get roles(): Roles {
    return (this.#roles ??= new Roles(this.#rawClient, this.#servers, this.#auth));
  }

  get samlProvider(): SamlProvider {
    return (this.#samlProvider ??= new SamlProvider(this.#rawClient, this.#servers, this.#auth));
  }

  get serverCertificateApi(): ServerCertificateApi {
    return (this.#serverCertificateApi ??= new ServerCertificateApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get serviceLastAccessedDetail(): ServiceLastAccessedDetail {
    return (this.#serviceLastAccessedDetail ??= new ServiceLastAccessedDetail(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get serviceSpecificCredentialApi(): ServiceSpecificCredentialApi {
    return (this.#serviceSpecificCredentialApi ??= new ServiceSpecificCredentialApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get signingCertificateApi(): SigningCertificateApi {
    return (this.#signingCertificateApi ??= new SigningCertificateApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get sshPublicKeyApi(): SshPublicKeyApi {
    return (this.#sshPublicKeyApi ??= new SshPublicKeyApi(this.#rawClient, this.#servers, this.#auth));
  }

  get trustanchor(): Trustanchor {
    return (this.#trustanchor ??= new Trustanchor(this.#rawClient, this.#servers, this.#auth));
  }

  get userPolicy(): UserPolicy {
    return (this.#userPolicy ??= new UserPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers, this.#auth));
  }

  get virtualMfaDeviceApi(): VirtualMfaDeviceApi {
    return (this.#virtualMfaDeviceApi ??= new VirtualMfaDeviceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
