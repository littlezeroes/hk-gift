# SidebarProvider / Sidebar / SidebarTrigger / SidebarRail / SidebarInset / SidebarInput / SidebarHeader / SidebarFooter / SidebarSeparator / SidebarContent / SidebarGroup / SidebarGroupLabel / SidebarGroupAction / SidebarGroupContent / SidebarMenu / SidebarMenuItem / SidebarMenuButton / SidebarMenuAction / SidebarMenuBadge / SidebarMenuSkeleton / SidebarMenuSub / SidebarMenuSubItem / SidebarMenuSubButton / useSidebar

Render the existing responsive controlled or uncontrolled sidebar and its menu primitives. The existing implementation and screens are the source of truth.

Existing implementation states: desktop, mobile, expanded, collapsed, offcanvas, icon, none, sidebar, floating, inset, left, right, active, disabled, skeleton. These are descriptions, not new public variants.

No JSX consumer of this package entry was found in `app/` or `apps/`. Same-name local screen implementations are excluded. No screen variant or sample copy is invented.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

Existing Sidebar → Sheet and tooltip compositions are retained despite the architecture’s strict base-only composite dependency rule. Cookie lifetime, keyboard shortcut, responsive breakpoint and randomized skeleton width remain behavior/geometry. The outline shadow still wraps the existing sidebar colors in hsl(); that questionable shipped declaration is preserved.
