"use client"

import type * as React from "react"
import { Users, FileText, LayoutDashboard, UserCircle } from "lucide-react"
import Image from "next/image"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from "@/components/ui/sidebar"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { useAuth } from "@/lib/auth-context"

const data = {
  adminNav: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
    },
    {
      title: "Contacts",
      url: "/contacts",
      icon: Users,
    },
    {
      title: "Forms",
      url: "/forms",
      icon: FileText,
    },
  ],
  nationalTeamsNav: [
    {
      title: "Men's",
      icon: UserCircle,
      items: [
        {
          title: "Senior Player Pool",
          url: "/mens/senior",
        },
        {
          title: "U20 Player Pool",
          url: "/mens/u20",
        },
        {
          title: "All Contacts",
          url: "/mens/all",
        },
      ],
    },
    {
      title: "Women's",
      icon: UserCircle,
      items: [
        {
          title: "Senior Player Pool",
          url: "/womens/senior",
        },
        {
          title: "U20 Player Pool",
          url: "/womens/u20",
        },
        {
          title: "All Contacts",
          url: "/womens/all",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user, isLoading } = useAuth()

  const userData = {
    name: user?.name || user?.email?.split("@")[0] || "User",
    email: user?.email || "",
    avatar: "",
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/" className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg shrink-0">
                  <Image
                    src="/images/design-mode/ef369b77527c03f7723bffded9fdf16c_101848.png"
                    alt="Organization Logo"
                    width={32}
                    height={32}
                    className="size-8 object-contain"
                  />
                </div>
                <div className="grid flex-1 text-left text-base leading-tight transition-all duration-200 group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:overflow-hidden group-data-[collapsible=icon]:invisible">
                  <span className="truncate font-semibold">Italia Lacrosse</span>
                  <span className="truncate text-sm text-muted-foreground">Dashboard</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.adminNav} groupLabel="Admin" />
        <NavMain items={data.nationalTeamsNav} groupLabel="National Teams" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} isLoading={isLoading} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
