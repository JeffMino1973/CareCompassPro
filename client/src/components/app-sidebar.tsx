import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import logoImage from "@assets/szjie_logo_fixed_1762556001580.png";

const adminMenuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: "dashboard",
  },
  {
    title: "Clients",
    url: "/clients",
    icon: "people",
  },
  {
    title: "Intake Forms",
    url: "/intakes",
    icon: "description",
  },
  {
    title: "Invoices",
    url: "/invoices",
    icon: "receipt",
  },
  {
    title: "NDIS Plans",
    url: "/ndis-plans",
    icon: "folder_special",
  },
  {
    title: "NDIS Compliance",
    url: "/ndis-compliance",
    icon: "verified",
  },
  {
    title: "Tax Receipts",
    url: "/tax-receipts",
    icon: "receipt_long",
  },
  {
    title: "Documents",
    url: "/documents",
    icon: "folder",
  },
  {
    title: "Appointments",
    url: "/appointments",
    icon: "event",
  },
  {
    title: "Templates",
    url: "/templates",
    icon: "email",
  },
];

const clientMenuItems = [
  {
    title: "My Dashboard",
    url: "/",
    icon: "dashboard",
  },
  {
    title: "My Profile",
    url: "/profile",
    icon: "person",
  },
  {
    title: "Appointments",
    url: "/my-appointments",
    icon: "event",
  },
  {
    title: "Invoices",
    url: "/my-invoices",
    icon: "receipt",
  },
  {
    title: "Documents",
    url: "/my-documents",
    icon: "folder",
  },
  {
    title: "Support Requests",
    url: "/support-requests",
    icon: "help",
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { user, isAdmin } = useAuth();
  
  const menuItems = isAdmin ? adminMenuItems : clientMenuItems;

  return (
    <Sidebar>
      <SidebarHeader className="p-6 border-b border-sidebar-border">
        <img 
          src={logoImage} 
          alt="SZ-JIE WANG" 
          className="w-48 mx-auto"
        />
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider">
            {isAdmin ? "Administration" : "My Portal"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Link href={item.url}>
                      <span className="material-icons text-xl">{item.icon}</span>
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-3">
          {user?.profileImageUrl ? (
            <img 
              src={user.profileImageUrl} 
              alt={user.firstName || "User"} 
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">
              {user?.firstName?.[0] || user?.email?.[0] || "U"}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate" data-testid="text-user-name">
              {user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user?.email || "User"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isAdmin ? "Administrator" : "Client"}
            </p>
          </div>
        </div>
        <a
          href="/api/logout"
          className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md hover-elevate active-elevate-2"
          data-testid="button-logout"
        >
          <span className="material-icons text-lg">logout</span>
          <span>Log Out</span>
        </a>
      </SidebarFooter>
    </Sidebar>
  );
}
