import { LayoutDashboard, FileText, Users, Image, ClipboardList, MessageSquare, LogOut, Trophy, UserCog, FolderOpen } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/hooks/useAuth";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import logoSci from "@/assets/logo-sci.png";

const allMenuItems = [
  { title: "Dashboard", url: "/pengelola", icon: LayoutDashboard, roles: ["admin", "editor"] },
  { title: "Berita", url: "/pengelola/berita", icon: FileText, roles: ["admin", "editor"] },
  { title: "Data Guru", url: "/pengelola/guru", icon: Users, roles: ["admin"] },
  { title: "Galeri", url: "/pengelola/galeri", icon: Image, roles: ["admin"] },
  { title: "Ekstrakurikuler", url: "/pengelola/ekskul", icon: Trophy, roles: ["admin"] },
  { title: "Pendaftaran", url: "/pengelola/pendaftaran", icon: ClipboardList, roles: ["admin"] },
  { title: "Pesan Kontak", url: "/pengelola/pesan", icon: MessageSquare, roles: ["admin"] },
  { title: "Media & File", url: "/pengelola/media", icon: FolderOpen, roles: ["admin"] },
  { title: "Manajemen User", url: "/pengelola/users", icon: UserCog, roles: ["admin"] },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { signOut, role } = useAuth();

  const menuItems = allMenuItems.filter((item) => role && item.roles.includes(role));

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2 px-2 py-4">
            <img src={logoSci} alt="SCI" className="w-6 h-6" />
            {!collapsed && <span className="font-black text-sm">Admin SCI</span>}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/pengelola"}
                      className="hover:bg-muted/50"
                      activeClassName="bg-muted text-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <Button variant="ghost" className="w-full justify-start gap-2" onClick={signOut}>
          <LogOut className="h-4 w-4" />
          {!collapsed && "Keluar"}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
