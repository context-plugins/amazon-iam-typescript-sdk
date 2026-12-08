import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inlinePolicySchema, type InlinePolicy } from "./inline-policy.js";
import { managedByTypeSchema, type ManagedByType } from "./managed-by-type.js";
import { parameterDefinitionSchema, type ParameterDefinition } from "./parameter-definition.js";
import { tagTemplateSchema, type TagTemplate } from "./tag-template.js";

export type RoleTemplateVersion = {
  /**
   * The Amazon Resource Name (ARN) that identifies the role template. For more information about
   * ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General Reference.
   */
  templateArn?: string;
  /** The friendly name that identifies the role template. */
  templateName?: string;
  /** The identifier of the role template version. */
  templateVersionId?: string;
  /** The description of the role template. */
  description?: string;
  /** The major version number of the role template. */
  majorVersion?: number;
  /**
   * The minor version that the service uses by default when you create a role from this template
   * without specifying a minor version.
   */
  defaultMinorVersion?: number;
  /** Indicates that the role template is managed by an Amazon Web Services service. */
  managedByType?: ManagedByType;
  /** The identifier of the Amazon Web Services service that manages the role template. */
  managedByValue?: string;
  /**
   * Specifies whether the role template is enabled. When a template is disabled, you cannot create
   * roles from it.
   */
  enabled?: boolean;
  /** The minor version number of this role template version. */
  minorVersion?: number;
  /**
   * The pattern that is used to generate the name of a role that is created from this template. The
   * pattern can include \@{parameter} placeholders that are replaced with the values you supply in
   * the ReplacementValues parameter of AcquireRole.
   */
  roleNamePattern?: string;
  /** The pattern that is used to generate the path of a role that is created from this template. */
  rolePathPattern?: string;
  /**
   * The pattern that is used to generate the description of a role that is created from this
   * template.
   */
  roleDescriptionPattern?: string;
  /**
   * The trust policy template that grants an entity permission to assume roles that you create from
   * this template.
   */
  assumeRolePolicyDocumentTemplate?: string;
  /**
   * A list of inline policy templates that the service embeds in roles that you create from this
   * template.
   */
  inlinePolicyTemplates?: InlinePolicy[];
  /**
   * A list of the ARNs of the managed policies that the service attaches to roles that you create
   * from this template.
   */
  managedPolicyArns?: string[];
  /**
   * The ARN of the policy that sets the permissions boundary for roles that you create from this
   * template. For more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web
   * Services General Reference.
   */
  permissionBoundaryArn?: string;
  /**
   * A list of the parameters that are defined for this role template version. You supply values for
   * these parameters when you create a role with AcquireRole.
   */
  parametersDefinition?: ParameterDefinition[];
  /** A list of tag templates that are applied to roles that are created from this template. */
  roleTagsTemplate?: TagTemplate[];
  /** The maximum session duration (in seconds) for roles that are created from this template. */
  maxSessionDuration?: number;
  /** Specifies whether this specific minor version of the role template is enabled. */
  versionEnabled?: boolean;
  /**
   * The date and time, in ISO 8601 date-time format, when the role template version was created.
   */
  createTimestamp?: Date;
  /**
   * The date and time, in ISO 8601 date-time format, when the role template version was last
   * updated.
   */
  updateTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleTemplateVersionSchema: Schema<RoleTemplateVersion> = s.object<RoleTemplateVersion>(
  {
    templateArn: s.optional(s.string()),
    templateName: s.optional(s.string()),
    templateVersionId: s.optional(s.string()),
    description: s.optional(s.string()),
    majorVersion: s.optional(s.int()),
    defaultMinorVersion: s.optional(s.int()),
    managedByType: s.optional(s.lazy(() => managedByTypeSchema)),
    managedByValue: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    minorVersion: s.optional(s.int()),
    roleNamePattern: s.optional(s.string()),
    rolePathPattern: s.optional(s.string()),
    roleDescriptionPattern: s.optional(s.string()),
    assumeRolePolicyDocumentTemplate: s.optional(s.string()),
    inlinePolicyTemplates: s.optional(s.array(s.lazy(() => inlinePolicySchema))),
    managedPolicyArns: s.optional(s.array(s.string())),
    permissionBoundaryArn: s.optional(s.string()),
    parametersDefinition: s.optional(s.array(s.lazy(() => parameterDefinitionSchema))),
    roleTagsTemplate: s.optional(s.array(s.lazy(() => tagTemplateSchema))),
    maxSessionDuration: s.optional(s.int()),
    versionEnabled: s.optional(s.boolean()),
    createTimestamp: s.optional(s.dateTime()),
    updateTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      templateArn: "TemplateArn",
      templateName: "TemplateName",
      templateVersionId: "TemplateVersionId",
      description: "Description",
      majorVersion: "MajorVersion",
      defaultMinorVersion: "DefaultMinorVersion",
      managedByType: "ManagedByType",
      managedByValue: "ManagedByValue",
      enabled: "Enabled",
      minorVersion: "MinorVersion",
      roleNamePattern: "RoleNamePattern",
      rolePathPattern: "RolePathPattern",
      roleDescriptionPattern: "RoleDescriptionPattern",
      assumeRolePolicyDocumentTemplate: "AssumeRolePolicyDocumentTemplate",
      inlinePolicyTemplates: "InlinePolicyTemplates",
      managedPolicyArns: "ManagedPolicyArns",
      permissionBoundaryArn: "PermissionBoundaryArn",
      parametersDefinition: "ParametersDefinition",
      roleTagsTemplate: "RoleTagsTemplate",
      maxSessionDuration: "MaxSessionDuration",
      versionEnabled: "VersionEnabled",
      createTimestamp: "CreateTimestamp",
      updateTimestamp: "UpdateTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
