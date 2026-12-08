import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDelegationRequestResponse = {
  /**
   * A deep link URL to the Amazon Web Services Management Console for managing the delegation
   * request. For a console based workflow, partners should redirect the customer to this URL. If
   * the customer is not logged in to any Amazon Web Services account, the Amazon Web Services
   * workflow will automatically direct the customer to log in and then display the delegation
   * request approval page.
   */
  consoleDeepLink?: string;
  /** The unique identifier for the created delegation request. */
  delegationRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDelegationRequestResponseSchema: Schema<CreateDelegationRequestResponse> =
  s.object<CreateDelegationRequestResponse>(
    {
      consoleDeepLink: s.optional(s.string()),
      delegationRequestId: s.optional(s.string()),
      _keysMap: {
        consoleDeepLink: "ConsoleDeepLink",
        delegationRequestId: "DelegationRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
