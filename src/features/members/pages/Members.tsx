import { useParams } from "react-router";
import PageHeader from "../../../shared/components/PageHeader";
import { useEffect } from "react";

import Avatar from "../../../shared/components/Avatar";
import clsx from "clsx";
import LoadingMembers from "./LoadingMembers";
import ProjectsError from "../../../shared/pages/ErrorPage";
import useProjectMembers from "../hooks/useGetProjectMember";

export default function Members() {
  const { projectId } = useParams();
  const { project, members, isLoading, isError, getProjectMembers } =
    useProjectMembers(projectId);
  useEffect(() => {
    getProjectMembers();
  }, []);

  if (isError)
    return <ProjectsError loadProjects={getProjectMembers} type="members" />;
  return (
    <div className="py-6">
      <PageHeader
        title="Project Members"
        breadcrumb={[
          { label: "PROJECTS", href: "/projects" },
          { label: project?.name ?? "", href: `/projects/${projectId}` },
          { label: "MEMBERS" },
        ]}
      />
      {isLoading ? (
        <LoadingMembers />
      ) : (
        <div className="mt-19.75 w-fit rounded-lg p-1 max-md:w-full max-md:px-4 max-md:py-8 md:mx-auto md:bg-tint-400">
          <ul className="w-full md:hidden">
            {members?.map((m) => (
              <li
                key={m.id}
                className="flex w-full items-center gap-3 rounded-xl bg-canvas-alt p-4 shadow-sm md:gap-0 md:rounded-none md:p-0 md:shadow-none"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4 md:w-97.25 md:flex-none md:py-[20.25px] md:ps-8">
                  <Avatar
                    name={m.name ?? ""}
                    type="soft"
                    className="shrink-0 rounded-lg bg-tint-400 px-3.25 py-[13.5px]"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold text-navy-700">
                      {m.name}
                    </p>
                    <p className="truncate text-[12px] text-ink-700">
                      {m.email}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 md:w-47 md:ps-8">
                  <p
                    className={clsx(
                      "w-fit rounded-xl px-3 py-1 text-[11px] font-bold uppercase",
                      (m.role === "owner" || m.role === "admin") &&
                        "bg-navy-700 text-canvas-alt",
                      m.role === "member" && "bg-brand-100",
                      m.role === "viewer" && "bg-tint-300",
                    )}
                  >
                    {m.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <table className="rounded-lg bg-[#E0E8FF4D] p-1 max-md:hidden">
            <thead>
              <tr className="">
                <th className="w-97.25 py-5 ps-8 text-start text-[11px] font-bold text-ink-700">
                  Members
                </th>
                <th className="w-47 py-5 ps-8 text-start text-[11px] font-bold text-ink-700">
                  ROLE
                </th>
              </tr>
            </thead>
            <tbody className="bg-canvas-alt">
              {members &&
                members.map((m) => {
                  return (
                    <tr>
                      <td className="flex gap-4 py-[20.25px] ps-8">
                        <Avatar
                          name={m.name ?? ""}
                          type="soft"
                          className="rounded-lg bg-tint-400 px-3.25 py-[13.5px]"
                        />
                        <div>
                          <p className="text-[14px] font-bold text-navy-700">
                            {m.name}
                          </p>
                          <p className="text-[12px] text-ink-700">{m.email}</p>
                        </div>
                      </td>
                      <td className="py-8.5 ps-8">
                        <p
                          className={clsx(
                            m.role === "owner" &&
                              "w-fit rounded-xl bg-navy-700 px-3 py-1 text-[11px] font-bold text-canvas-alt",
                            m.role === "viewer" && "bg-tint-300",
                            m.role === "member" && "bg-brand-100",
                          )}
                        >
                          {m.role}
                        </p>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
