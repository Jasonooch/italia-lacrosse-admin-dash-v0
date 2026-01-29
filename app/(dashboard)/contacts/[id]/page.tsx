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
import { Mail, Phone, MapPin, Calendar, GraduationCap, Users, Save, ArrowLeft, Copy, Trash2 } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type Contact = {
  id: string
  name: string
  email: string
  phone: string
  team: "Men's Senior" | "Women's Senior" | "Men's U20" | "Women's U20"
  position: "Attack" | "Midfield" | "Defense" | "Goalie" | "Face-Off"
  college: string
  company?: string
  role?: string
  address?: string
  tags?: string[]
  dateAdded: string
  lastContact?: string
  notes?: string
}

const mockContacts: Contact[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@example.com",
    phone: "+1 (555) 123-4567",
    team: "Women's Senior",
    position: "Midfield",
    college: "Northwestern University",
    company: "TechCorp",
    role: "Product Manager",
    address: "123 Main St, Chicago, IL 60601",
    tags: ["Captain", "Alumni"],
    dateAdded: "2024-01-15",
    lastContact: "2024-02-10",
    notes: "Team captain with excellent leadership skills. Northwestern alumna.",
  },
  {
    id: "2",
    name: "David Chen",
    email: "david.chen@example.com",
    phone: "+1 (555) 234-5678",
    team: "Men's Senior",
    position: "Attack",
    college: "Johns Hopkins University",
    company: "StartupXYZ",
    role: "CTO",
    address: "456 Oak Ave, Baltimore, MD 21218",
    tags: ["Recruit", "All-Star"],
    dateAdded: "2024-01-20",
    lastContact: "2024-02-08",
    notes: "Exceptional offensive player. Johns Hopkins All-American.",
  },
]

export default function ContactDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const contact = mockContacts.find((c) => c.id === id)
  const { toast } = useToast()
  const router = useRouter()
  const { token } = useAuth()

  const [isEditing, setIsEditing] = useState(false)
  const [editedContact, setEditedContact] = useState<Contact | null>(contact || null)
  const [isDeleting, setIsDeleting] = useState(false)

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied to clipboard",
        description: `${label} has been copied to your clipboard.`,
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async () => {
    if (!token) {
      toast({
        title: "Error",
        description: "You must be logged in to delete contacts",
        variant: "destructive",
      })
      return
    }

    setIsDeleting(true)

    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to delete contact")
      }

      toast({
        title: "Contact deleted",
        description: "The contact has been successfully deleted.",
      })

      router.push(`/contacts?deleted=${encodeURIComponent(contact.name)}`)
    } catch (error) {
      console.error("[v0] Delete error:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete contact",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  if (!contact || !editedContact) {
    return (
      <SidebarInset>
        <div className="p-4">Contact not found</div>
      </SidebarInset>
    )
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const handleSave = () => {
    // In real implementation, save to backend
    console.log("Saving contact:", editedContact)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedContact(contact ? { ...contact } : null)
    setIsEditing(false)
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
                <BreadcrumbPage>{contact.name}</BreadcrumbPage>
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
                    {getInitials(contact.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-3xl mb-3">{contact.name}</CardTitle>
                  <Badge variant="default" className="bg-primary text-base px-4 py-1">
                    {contact.position}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-3">
                {isEditing ? (
                  <>
                    <Button onClick={handleSave} size="lg">
                      <Save className="mr-2 h-5 w-5" />
                      Save Changes
                    </Button>
                    <Button onClick={handleCancel} variant="outline" size="lg">
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button onClick={() => setIsEditing(true)} size="lg">
                      Edit Contact
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="lg" className="text-destructive hover:text-destructive bg-transparent">
                          <Trash2 className="mr-2 h-5 w-5" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the contact{" "}
                            <span className="font-semibold">{contact.name}</span> and remove all their data from the
                            collection.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            {isDeleting ? "Deleting..." : "Delete Contact"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </>
                )}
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
                  <Label htmlFor="email" className="text-base">
                    <Mail className="inline h-5 w-5 mr-2" />
                    Email
                  </Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      value={editedContact.email}
                      onChange={(e) => setEditedContact({ ...editedContact, email: e.target.value })}
                      className="h-12 text-base"
                    />
                  ) : (
                    <div className="group inline-flex items-center gap-1 pl-7">
                      <p className="text-base font-medium">{contact.email}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => copyToClipboard(contact.email, "Email")}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base">
                    <Phone className="inline h-5 w-5 mr-2" />
                    Phone
                  </Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={editedContact.phone}
                      onChange={(e) => setEditedContact({ ...editedContact, phone: e.target.value })}
                      className="h-12 text-base"
                    />
                  ) : (
                    <div className="group inline-flex items-center gap-1 pl-7">
                      <p className="text-base font-medium">{contact.phone}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => copyToClipboard(contact.phone, "Phone")}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="text-base">
                    <MapPin className="inline h-5 w-5 mr-2" />
                    Address
                  </Label>
                  {isEditing ? (
                    <Input
                      id="address"
                      value={editedContact.address || ""}
                      onChange={(e) => setEditedContact({ ...editedContact, address: e.target.value })}
                      className="h-12 text-base"
                    />
                  ) : (
                    <div className="group inline-flex items-center gap-1 pl-7">
                      <p className="text-base font-medium">{contact.address || "N/A"}</p>
                      {contact.address && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => copyToClipboard(contact.address || "", "Address")}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-base">
                    <Calendar className="inline h-5 w-5 mr-2" />
                    Date Added
                  </Label>
                  <p className="text-base text-muted-foreground pl-7">
                    {new Date(contact.dateAdded).toLocaleDateString()}
                  </p>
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
                    Team
                  </Label>
                  {isEditing ? (
                    <Select
                      value={editedContact.team}
                      onValueChange={(value) => setEditedContact({ ...editedContact, team: value as Contact["team"] })}
                    >
                      <SelectTrigger id="team" className="h-12 text-base">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Men's Senior">{"Men's Senior"}</SelectItem>
                        <SelectItem value="Women's Senior">{"Women's Senior"}</SelectItem>
                        <SelectItem value="Men's U20">{"Men's U20"}</SelectItem>
                        <SelectItem value="Women's U20">{"Women's U20"}</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-base font-medium pl-7">{contact.team}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position" className="text-base">
                    Position
                  </Label>
                  {isEditing ? (
                    <Select
                      value={editedContact.position}
                      onValueChange={(value) =>
                        setEditedContact({ ...editedContact, position: value as Contact["position"] })
                      }
                    >
                      <SelectTrigger id="position" className="h-12 text-base">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Attack">Attack</SelectItem>
                        <SelectItem value="Midfield">Midfield</SelectItem>
                        <SelectItem value="Defense">Defense</SelectItem>
                        <SelectItem value="Goalie">Goalie</SelectItem>
                        <SelectItem value="Face-Off">Face-Off</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-base font-medium">{contact.position}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="college" className="text-base">
                    <GraduationCap className="inline h-5 w-5 mr-2" />
                    College
                  </Label>
                  {isEditing ? (
                    <Input
                      id="college"
                      value={editedContact.college}
                      onChange={(e) => setEditedContact({ ...editedContact, college: e.target.value })}
                      className="h-12 text-base"
                    />
                  ) : (
                    <p className="text-base font-medium pl-7">{contact.college}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea
                  value={editedContact.notes || ""}
                  onChange={(e) => setEditedContact({ ...editedContact, notes: e.target.value })}
                  rows={8}
                  placeholder="Add notes about this contact..."
                  className="text-base"
                />
              ) : (
                <p className="text-base text-muted-foreground">{contact.notes || "No notes available"}</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  )
}
