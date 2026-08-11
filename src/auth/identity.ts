/**
 * Conceptual shape of a PCC identity once the future School Management
 * Portal has a real backend. Not persisted anywhere today — this exists so
 * the eventual data model is designed deliberately rather than bolted on.
 *
 * The durable link between Microsoft Entra ID and a PCC account MUST be
 * `tenantId + entraObjectId`, never `email`/`userPrincipalName`/`username`
 * alone — those can change (marriage, correction, rename) while the Entra
 * object ID is immutable for the life of the account. See
 * docs/AUTHENTICATION_ARCHITECTURE.md.
 */
export interface PccUser {
  id: string;
  tenantId: string;
  entraObjectId: string;
  userPrincipalName: string;
  email: string;
  displayName: string;
  accountType: "student" | "faculty" | "staff" | "administrator" | "it";
  institutionalRole: string;
  studentNumber?: string;
  employeeNumber?: string;
  department?: string;
  academicProgram?: string;
  accountStatus: "active" | "inactive" | "suspended";
}

/**
 * What's actually available today, in the browser, from an MSAL account
 * object after a successful Microsoft sign-in. A real PccUser record would
 * be resolved server-side from `homeAccountId`'s tenantId + objectId parts,
 * not constructed on the client.
 */
export interface AuthenticatedMicrosoftIdentity {
  tenantId: string;
  entraObjectId: string;
  userPrincipalName: string;
  displayName: string;
}
