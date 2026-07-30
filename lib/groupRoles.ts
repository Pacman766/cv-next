import type { ExperienceRole } from '@/data/types';

export interface RoleGroup {
  org: string;
  roles: ExperienceRole[];
}

/**
 * Collapses consecutive roles at the same organization into one group, so the
 * company name is rendered once and the roles under it read as a promotion
 * track rather than as separate jobs. Order-agnostic: works for the site
 * (newest first) and the resume (oldest first).
 */
export function groupRolesByOrg(roles: ExperienceRole[]): RoleGroup[] {
  return roles.reduce<RoleGroup[]>((groups, role) => {
    const last = groups[groups.length - 1];
    if (last && last.org === role.org) {
      last.roles.push(role);
    } else {
      groups.push({ org: role.org, roles: [role] });
    }
    return groups;
  }, []);
}
