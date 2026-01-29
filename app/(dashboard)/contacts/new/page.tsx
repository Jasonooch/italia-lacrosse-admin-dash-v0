"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Calendar, GraduationCap, Users, Save, ArrowLeft, UserPlus } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

type Contact = {
  name: string
  email: string
  phone: string
  team: "Men's Senior" | "Women's Senior" | "Men's U20" | "Women's U20" | ""
  position: "Attack" | "Midfield" | "Defense" | "Goalie" | "Face-Off" | ""
  college: string
  address?: string
  notes?: string
}

export default function NewContactPage() {
  const router = useRouter()
  const [newContact, setNewContact] = useState<Contact>({
    name: "",
    email: "",
    phone: "",
    team: "",
    position: "",
    college: "",
    address: "",
    notes: "",
  })

  const getInitials = (name: string) => {
    if (!name) return "NC"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const handleSave = () => {
    // In real implementation, save to backend
    console.log("Creating new contact:", newContact)
    // After successful save, redirect to contacts list
    router.push("/contacts")
  }

  const handleCancel = () => {
    router.push("/contacts")
  }

  const isFormValid = () => {
    return (
      newContact.name.trim() !== "" &&
      newContact.email.trim() !== "" &&
      newContact.phone.trim() !== "" &&
      newContact.team !== "" &&
      newContact.position !== "" &&
      newContact.college.trim() !== ""
    )
  }

  return (
    <SidebarInset>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/contacts">
                  <ArrowLeft className="h-4 w-4 mr-2 inline" />
                  Contacts
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>New Contact</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
        <div className="grid gap-6">
          <Card>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24 bg-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-semibold">
                    {getInitials(newContact.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-3xl mb-3">
                    <UserPlus className="inline h-8 w-8 mr-3" />
                    New Contact
                  </CardTitle>
                  <p className="text-muted-foreground text-base">Fill in the details to add a new contact</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={handleSave} size="lg" disabled={!isFormValid()}>
                  <Save className="mr-2 h-5 w-5" />
                  Save Contact
                </Button>
                <Button onClick={handleCancel} variant="outline" size="lg">
                  Cancel
                </Button>
              </div>
            </CardHeader>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    placeholder="Enter full name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base">
                    <Mail className="inline h-5 w-5 mr-2" />
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={newContact.email}
                    onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                    placeholder="email@example.com"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base">
                    <Phone className="inline h-5 w-5 mr-2" />
                    Phone <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="text-base">
                    <MapPin className="inline h-5 w-5 mr-2" />
                    Address
                  </Label>
                  <Input
                    id="address"
                    value={newContact.address || ""}
                    onChange={(e) => setNewContact({ ...newContact, address: e.target.value })}
                    placeholder="123 Main St, City, State ZIP"
                    className="h-12 text-base"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Team Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="team" className="text-base">
                    <Users className="inline h-5 w-5 mr-2" />
                    Team <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={newContact.team}
                    onValueChange={(value) => setNewContact({ ...newContact, team: value as Contact["team"] })}
                  >
                    <SelectTrigger id="team" className="h-12 text-base">
                      <SelectValue placeholder="Select a team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Men's Senior">{"Men's Senior"}</SelectItem>
                      <SelectItem value="Women's Senior">{"Women's Senior"}</SelectItem>
                      <SelectItem value="Men's U20">{"Men's U20"}</SelectItem>
                      <SelectItem value="Women's U20">{"Women's U20"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position" className="text-base">
                    Position <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={newContact.position}
                    onValueChange={(value) =>
                      setNewContact({ ...newContact, position: value as Contact["position"] })
                    }
                  >
                    <SelectTrigger id="position" className="h-12 text-base">
                      <SelectValue placeholder="Select a position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Attack">Attack</SelectItem>
                      <SelectItem value="Midfield">Midfield</SelectItem>
                      <SelectItem value="Defense">Defense</SelectItem>
                      <SelectItem value="Goalie">Goalie</SelectItem>
                      <SelectItem value="Face-Off">Face-Off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="college" className="text-base">
                    <GraduationCap className="inline h-5 w-5 mr-2" />
                    College <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="college"
                    value={newContact.college}
                    onChange={(e) => setNewContact({ ...newContact, college: e.target.value })}
                    placeholder="University name"
                    className="h-12 text-base"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={newContact.notes || ""}
                onChange={(e) => setNewContact({ ...newContact, notes: e.target.value })}
                rows={8}
                placeholder="Add notes about this contact..."
                className="text-base"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  )
}
