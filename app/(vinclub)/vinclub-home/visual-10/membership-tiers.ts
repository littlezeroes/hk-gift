export const MEMBERSHIP_TIERS=["Thành viên","Vàng","Bạch Kim","Kim Cương"] as const;
export type MembershipTier=(typeof MEMBERSHIP_TIERS)[number];
export function resolveMembershipTier(value:unknown):MembershipTier{
 return typeof value==="string"&&MEMBERSHIP_TIERS.includes(value as MembershipTier)?value as MembershipTier:"Vàng";
}
