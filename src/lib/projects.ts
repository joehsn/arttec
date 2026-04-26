import { projects as rawProjects } from "@/projects.data.json";

export const projects = rawProjects.map((project) => ({
  ...project,
  branchCount: project.branches.length,
  totalAreaSqM: project.branches.reduce(
    (total, branch) => total + branch.areaSqM,
    0,
  ),
}));

export type Project = (typeof projects)[number];

export function getProjectById(id: number) {
  return projects.find((project) => project.id === id);
}
