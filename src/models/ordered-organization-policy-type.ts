import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrderedOrganizationPolicyType = {
  /**
   * A list of SCP documents that apply at this level of the Organizations hierarchy. Each document
   * is specified as a string containing the complete, valid JSON text of an SCP.
   */
  serviceControlPolicyInputList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderedOrganizationPolicyTypeSchema: Schema<OrderedOrganizationPolicyType> =
  s.object<OrderedOrganizationPolicyType>(
    {
      serviceControlPolicyInputList: s.optional(s.array(s.string())),
      _keysMap: {
        serviceControlPolicyInputList: "ServiceControlPolicyInputList",
      },
    },
    { additionalProperties: s.json() },
  );
