import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateServerCertificateRequest = {
  /** @default "UpdateServerCertificate" */
  action?: "UpdateServerCertificate";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the server certificate that you want to update. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  serverCertificateName: string;
  /**
   * The new path for the server certificate. Include this only if you are updating the server
   * certificate's path. This parameter allows (through its regex pattern) a string of characters
   * consisting of either a forward slash (/) by itself or a string that must begin and end with
   * forward slashes. In addition, it can contain any ASCII character from the ! (\u0021) through
   * the DEL character (\u007F), including most punctuation characters, digits, and upper and
   * lowercased letters.
   */
  newPath?: string;
  /**
   * The new name for the server certificate. Include this only if you are updating the server
   * certificate's name. The name of the certificate cannot contain any spaces. This parameter
   * allows (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  newServerCertificateName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateServerCertificateRequestSchema: Schema<ActionUpdateServerCertificateRequest> =
  s.object<ActionUpdateServerCertificateRequest>(
    {
      action: s.defaulted(s.literal("UpdateServerCertificate"), "UpdateServerCertificate"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      serverCertificateName: s.string(),
      newPath: s.optional(s.string()),
      newServerCertificateName: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        serverCertificateName: "ServerCertificateName",
        newPath: "NewPath",
        newServerCertificateName: "NewServerCertificateName",
      },
    },
    { additionalProperties: s.json() },
  );
