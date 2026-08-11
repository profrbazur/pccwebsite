import { Seo } from "@/components/ui/Seo";
import { useAuth } from "@/auth/AuthContext";

export function PortalProfilePage() {
  const { identity } = useAuth();

  return (
    <>
      <Seo title="Portal Profile" description="Your PCC Portal profile." path="/portal/profile" />
      <div>
        <h1 className="text-2xl font-semibold text-pcc-green-950">Your Profile</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pcc-green-900/75">
          Identity fields resolved from your Microsoft 365 sign-in. A full
          PCC profile (student/employee number, department, program) will be
          populated once the portal has a backend to resolve it.
        </p>

        <dl className="mt-8 max-w-lg space-y-4 rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
              Display Name
            </dt>
            <dd className="mt-1 text-sm text-pcc-green-950">{identity?.displayName ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
              User Principal Name
            </dt>
            <dd className="mt-1 text-sm text-pcc-green-950">{identity?.userPrincipalName ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
              Entra Tenant ID
            </dt>
            <dd className="mt-1 font-mono text-xs text-pcc-green-950">{identity?.tenantId ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-pcc-green-600">
              Entra Object ID
            </dt>
            <dd className="mt-1 font-mono text-xs text-pcc-green-950">{identity?.entraObjectId ?? "—"}</dd>
            <p className="mt-1 text-xs text-pcc-green-900/60">
              This pair — tenant ID + object ID — is the durable identity
              link the future portal will use, not your email address.
            </p>
          </div>
        </dl>
      </div>
    </>
  );
}
