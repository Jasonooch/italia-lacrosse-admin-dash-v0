"use client"

import { LogOut } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const { logout } = useAuth()
  
  return (
    <Button 
      variant="ghost" 
      size="sm"
      onClick={logout}
      className="w-full justify-start"
    >
      <LogOut className="mr-2 h-4 w-4" />
      Log out
    </Button>
  )
}
