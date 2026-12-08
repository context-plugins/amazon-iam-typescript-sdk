import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { virtualMfaDeviceSchema, type VirtualMfaDevice } from "./virtual-mfa-device.js";

export type CreateVirtualMfaDeviceResponse = {
  virtualMfaDevice: VirtualMfaDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVirtualMfaDeviceResponseSchema: Schema<CreateVirtualMfaDeviceResponse> =
  s.object<CreateVirtualMfaDeviceResponse>(
    {
      virtualMfaDevice: virtualMfaDeviceSchema,
      _keysMap: {
        virtualMfaDevice: "VirtualMFADevice",
      },
    },
    { additionalProperties: s.json() },
  );
