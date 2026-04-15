import landing from "./landing-page-saas.js";
import dashboard from "./dashboard-web.js";
import appJs from "./aplicacao-javascript.js";

export const projects = [
  landing,
  dashboard,
  appJs
];

export function getProjectBySlug(slug) {
  return projects.find(p => p.slug === slug);
}
