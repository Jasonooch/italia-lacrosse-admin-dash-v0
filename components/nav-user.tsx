"use client"

import { DropdownMenuGroup } from "@/components/ui/dropdown-menu"

import { ChevronsUpDown, LogOut, Sparkles, BadgeCheck, CreditCard, Bell } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"
import { useAuth } from "@/lib/auth-context"

function getInitials(name: string): string {
  const names = name.split(" ")
  if (names.length === 1) return names[0].charAt(0).toUpperCase()
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase()
}

export function NavUser({
  user,
  isLoading = false,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
  isLoading?: boolean
}) {
  const { isMobile } = useSidebar()
  const { logout } = useAuth()
  const initials = isLoading ? "..." : getInitials(user.name)

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground group-data-[collapsible=icon]:justify-center"
            >
              <Avatar className="h-8 w-8 rounded-lg shrink-0">
                {user.avatar && <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />}
                <AvatarFallback className="rounded-lg flex items-center justify-center text-sm">{initials}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-base leading-tight group-data-[collapsible=icon]:hidden">
                {isLoading ? (
                  <>
                    <span className="truncate font-medium text-muted-foreground">Loading...</span>
                    <span className="truncate text-sm text-muted-foreground">Please wait</span>
                  </>
                ) : (
                  <>
                    <span className="truncate font-medium">{user.name}</span>
                    <span className="truncate text-sm text-muted-foreground">{user.email}</span>
                  </>
                )}
              </div>
              <ChevronsUpDown className="ml-auto size-5 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  {user.avatar && <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />}
                  <AvatarFallback className="rounded-lg flex items-center justify-center text-sm">{initials}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{isLoading ? "Loading..." : user.name}</span>
                  <span className="truncate text-xs">{isLoading ? "" : user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
