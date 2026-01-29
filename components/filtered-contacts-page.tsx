"use client"

import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ArrowUpDown, Download, Filter } from "lucide-react"
import { useState, useMemo } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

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

// Mock contacts data - in production, this would come from API/database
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
  {
    id: "3",
    name: "Maria Rodriguez",
    email: "maria.r@example.com",
    phone: "+1 (555) 345-6789",
    team: "Women's U20",
    position: "Defense",
    college: "University of North Carolina",
    company: "Creative Co",
    role: "Designer",
    address: "789 Pine Rd, Chapel Hill, NC 27514",
    tags: ["Rising Star"],
    dateAdded: "2024-01-22",
    lastContact: "2024-02-05",
    notes: "Strong defensive presence. UNC scholarship athlete.",
  },
  {
    id: "4",
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 456-7890",
    team: "Men's Senior",
    position: "Goalie",
    college: "University of Maryland",
    company: "Finance Corp",
    role: "Analyst",
    address: "321 Elm St, College Park, MD 20742",
    tags: ["MVP", "Captain"],
    dateAdded: "2024-01-18",
    lastContact: "2024-02-12",
    notes: "Three-time MVP. Exceptional save percentage.",
  },
  {
    id: "5",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+1 (555) 567-8901",
    team: "Women's Senior",
    position: "Attack",
    college: "Boston College",
    company: "Marketing Inc",
    role: "Director",
    address: "654 Maple Dr, Boston, MA 02134",
    tags: ["Veteran", "Mentor"],
    dateAdded: "2024-01-10",
    lastContact: "2024-02-09",
    notes: "Veteran player with mentorship role. Boston College Hall of Fame.",
  },
  {
    id: "6",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    phone: "+1 (555) 678-9012",
    team: "Men's U20",
    position: "Face-Off",
    college: "Duke University",
    company: "Tech Solutions",
    role: "Engineer",
    address: "987 Cedar Ln, Durham, NC 27708",
    tags: ["Specialist"],
    dateAdded: "2024-01-25",
    lastContact: "2024-02-11",
    notes: "Elite face-off specialist. Duke record holder.",
  },
  {
    id: "7",
    name: "Jessica Wilson",
    email: "jessica.wilson@example.com",
    phone: "+1 (555) 789-0123",
    team: "Women's U20",
    position: "Midfield",
    college: "Syracuse University",
    company: "Design Studio",
    role: "Creative Director",
    address: "147 Birch Way, Syracuse, NY 13210",
    tags: ["Prospect"],
    dateAdded: "2024-01-28",
    lastContact: "2024-02-07",
    notes: "High-potential midfield prospect. Syracuse recruit.",
  },
  {
    id: "8",
    name: "Robert Taylor",
    email: "robert.taylor@example.com",
    phone: "+1 (555) 890-1234",
    team: "Men's Senior",
    position: "Defense",
    college: "University of Virginia",
    company: "Law Firm LLC",
    role: "Partner",
    address: "258 Willow St, Charlottesville, VA 22903",
    tags: ["Alumni", "Donor"],
    dateAdded: "2024-01-12",
    lastContact: "2024-02-06",
    notes: "Former defensive captain. Major program supporter.",
  },
]

type SortKey = keyof Contact
type SortOrder = "asc" | "desc"

interface FilteredContactsPageProps {
  title: string
  description: string
  gender: "Men's" | "Women's"
  team?: "Men's Senior" | "Women's Senior" | "Men's U20" | "Women's U20"
}

export function FilteredContactsPage({ title, description, gender, team }: FilteredContactsPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [positionFilter, setPositionFilter] = useState<string>("all")
  const [sortKey, setSortKey] = useState<SortKey>("name")
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc")
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [exportOption, setExportOption] = useState("all")
  const { toast } = useToast()

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("asc")
    }
  }

  // Filter contacts based on gender and team
  const filteredAndSortedContacts = useMemo(() => {
    const filtered = mockContacts.filter((contact) => {
      const query = searchQuery.toLowerCase()
      const matchesSearch =
        contact.name.toLowerCase().includes(query) ||
        contact.email.toLowerCase().includes(query) ||
        contact.college.toLowerCase().includes(query)
      
      // Filter by gender (check if team starts with "Men's" or "Women's")
      const matchesGender = contact.team.startsWith(gender)
      
      // Filter by specific team if provided
      const matchesTeam = team ? contact.team === team : true
      
      const matchesPosition = positionFilter === "all" || contact.position === positionFilter
      
      return matchesSearch && matchesGender && matchesTeam && matchesPosition
    })

    filtered.sort((a, b) => {
      const aValue = a[sortKey]
      const bValue = b[sortKey]

      if (aValue === undefined) return 1
      if (bValue === undefined) return -1

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
      return 0
    })

    return filtered
  }, [searchQuery, positionFilter, sortKey, sortOrder, gender, team])

  const exportToCSV = () => {
    const dataToExport = exportOption === "all" ? 
      mockContacts.filter(c => c.team.startsWith(gender) && (team ? c.team === team : true)) : 
      filteredAndSortedContacts

    const headers = ["Name", "Email", "Phone", "Team", "Position", "College"]
    const csvContent = [
      headers.join(","),
      ...dataToExport.map((contact) =>
        [
          `"${contact.name}"`,
          `"${contact.email}"`,
          `"${contact.phone}"`,
          `"${contact.team}"`,
          `"${contact.position}"`,
          `"${contact.college}"`,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `${title.toLowerCase().replace(/\s+/g, '-')}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setExportDialogOpen(false)
  }

  const allFilteredCount = mockContacts.filter(c => c.team.startsWith(gender) && (team ? c.team === team : true)).length

  return (
    <SidebarInset>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
        <div className="space-y-8">
          <Card>
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{title}</CardTitle>
                  <CardDescription className="mt-2 text-base">
                    {description}
                  </CardDescription>
                </div>
                <div className="flex gap-3">
                  <Link href="/contacts/new">
                    <Button size="lg" variant="default">
                      Add Contact
                    </Button>
                  </Link>
                  <Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="lg" variant="outline">
                        <Download className="mr-2 h-5 w-5" />
                        Export
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Export Contacts</DialogTitle>
                        <DialogDescription>Choose which contacts to export as CSV</DialogDescription>
                      </DialogHeader>
                      <div className="py-6">
                        <RadioGroup value={exportOption} onValueChange={setExportOption} className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="all" id="all" />
                            <Label htmlFor="all" className="text-base">
                              Export all contacts ({allFilteredCount} total)
                            </Label>
                          </div>
                          <div className="flex items-center space-x-3">
                            <RadioGroupItem value="filtered" id="filtered" />
                            <Label htmlFor="filtered" className="text-base">
                              Export filtered contacts ({filteredAndSortedContacts.length} filtered)
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setExportDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={exportToCSV}>Download CSV</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search contacts by name, email, or college..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-muted-foreground" />
                    <Select value={positionFilter} onValueChange={setPositionFilter}>
                      <SelectTrigger className="w-[140px] h-12">
                        <SelectValue placeholder="All Positions" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Positions</SelectItem>
                        <SelectItem value="Attack">Attack</SelectItem>
                        <SelectItem value="Midfield">Midfield</SelectItem>
                        <SelectItem value="Defense">Defense</SelectItem>
                        <SelectItem value="Goalie">Goalie</SelectItem>
                        <SelectItem value="Face-Off">Face-Off</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("name")} className="h-10 px-3">
                          Name
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("team")} className="h-10 px-3">
                          Team
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("position")} className="h-10 px-3">
                          Position
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("college")} className="h-10 px-3">
                          College
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAndSortedContacts.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="h-32 text-center text-base">
                          No contacts found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAndSortedContacts.map((contact) => (
                        <TableRow
                          key={contact.id}
                          className="cursor-pointer hover:bg-accent transition-colors"
                          onClick={() => {
                            window.location.href = `/contacts/${contact.id}`
                          }}
                        >
                          <TableCell className="font-medium">{contact.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-sm px-3 py-1">
                              {contact.team}
                            </Badge>
                          </TableCell>
                          <TableCell>{contact.position}</TableCell>
                          <TableCell>{contact.college}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-6 text-base text-muted-foreground">
                Showing {filteredAndSortedContacts.length} of {allFilteredCount} contacts
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  )
}
