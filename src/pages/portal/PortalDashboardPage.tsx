import { Seo } from "@/components/ui/Seo";
import { useAuth } from "@/auth/AuthContext";

const futureModules = [
  {
    title: "Student Portal",
    items: ["Profile", "Enrollment", "Class Schedule", "Grades", "Academic History"],
  },
  {
    title: "Faculty Portal",
    items: ["Teaching Assignments", "Class Lists", "Attendance", "Grade Submission"],
  },
  {
    title: "Registrar",
    items: ["Student Records", "Enrollment", "Curricula", "Document Requests"],
  },
  {
    title: "Executive Leadership",
    items: ["Institutional Dashboards", "Enrollment Reports", "Governance Information"],
  },
];

export function PortalDashboardPage() {
  const { identity } = useAuth();

  return (
    <>
      <Seo title="Portal Dashboard" description="PCC Portal dashboard." path="/portal/dashboard" />
      <div>
        <h1 className="text-2xl font-semibold text-pcc-green-950">
          Welcome{identity ? `, ${identity.displayName}` : ""}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pcc-green-900/75">
          You're signed in through Microsoft 365. This is the shell of PCC's
          future School Management Portal — the modules below are reserved
          extension points, not yet implemented.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {futureModules.map((module) => (
            <div key={module.title} className="rounded-xl border border-pcc-green-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-pcc-green-950">{module.title}</h2>
                <span className="rounded-full bg-pcc-green-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-pcc-green-700">
                  Planned
                </span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {module.items.map((item) => (
                  <li key={item} className="text-sm text-pcc-green-900/70">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
