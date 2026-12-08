import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mappingRuleSchema, type MappingRule } from "./mapping-rule.js";

export type ProfilesMappingsRequest = {
  /** Fields (x509Subject, x509Issuer and x509SAN) within X.509 certificates. */
  certificateField: string;
  /** A list of mapping entries for every supported specifier or sub-field. */
  mappingRules: MappingRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilesMappingsRequestSchema: Schema<ProfilesMappingsRequest> =
  s.object<ProfilesMappingsRequest>(
    {
      certificateField: s.string(),
      mappingRules: s.array(s.lazy(() => mappingRuleSchema)),
    },
    { additionalProperties: s.json() },
  );
