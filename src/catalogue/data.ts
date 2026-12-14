export const categories = ["All", "Homes", "Work", "Culture"];
export type Project = { id: number; name: string; city: string; type: string };
export const projects: Project[] = [
  ["Courtyard House", "Pune", "Homes"],
  ["North Studio", "Mumbai", "Work"],
  ["Gallery No. 6", "Kochi", "Culture"],
  ["House on a Hill", "Lonavala", "Homes"],
  ["Clay Pavilion", "Jaipur", "Culture"],
  ["The Workshop", "Ahmedabad", "Work"],
].map(([name, city, type], i) => ({ id: i + 1, name, city, type }));
export function filterProjects(
  rows: Project[],
  category: string,
  query: string,
) {
  return rows.filter(
    (p) =>
      (category === "All" || p.type === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
}
export type Result = {
  ids: number[];
  logs: string[];
  checks: { label: string; ok: boolean; want: string; got: string }[];
  error?: string;
};
