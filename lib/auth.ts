export type Role = "SUPER_ADMIN" | "TIM_DEWAN" | "TIM_BONGSOR" | "TIM_ASPIRASI";
export function requireRole(session: { role: Role } | null, allowed: Role[]) {
  if (!session || !allowed.includes(session.role)) throw new Error("Forbidden: role not allowed");
  return true;
}
export function getRoles(): Role[] {
  return ["SUPER_ADMIN", "TIM_DEWAN", "TIM_BONGSOR", "TIM_ASPIRASI"];
}
