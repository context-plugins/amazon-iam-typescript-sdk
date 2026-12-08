import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { virtualMfaDeviceSchema, type VirtualMfaDevice } from "./virtual-mfa-device.js";

export type ListVirtualMfaDevicesResponse = {
  /**
   * The list of virtual MFA devices in the current account that match the AssignmentStatus value
   * that was passed in the request.
   */
  virtualMfaDevices: VirtualMfaDevice[];
  /**
   * A flag that indicates whether there are more items to return. If your results were truncated,
   * you can make a subsequent pagination request using the Marker request parameter to retrieve
   * more items. Note that IAM might return fewer than the MaxItems number of results even when
   * there are more results available. We recommend that you check IsTruncated after every call to
   * ensure that you receive all your results.
   */
  isTruncated?: boolean;
  /**
   * When IsTruncated is true, this element is present and contains the value to use for the Marker
   * parameter in a subsequent pagination request.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVirtualMfaDevicesResponseSchema: Schema<ListVirtualMfaDevicesResponse> =
  s.object<ListVirtualMfaDevicesResponse>(
    {
      virtualMfaDevices: s.array(s.lazy(() => virtualMfaDeviceSchema)),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      _keysMap: {
        virtualMfaDevices: "VirtualMFADevices",
        isTruncated: "IsTruncated",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
