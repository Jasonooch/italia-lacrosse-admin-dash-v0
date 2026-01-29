"use client"

import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ArrowUpDown, Plus } from "lucide-react"
import { useState, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import Link from "next/link"

type Submission = {
  id: string
  submittedAt: string
  email: string
  name: string
  status: "New" | "Reviewed" | "Responded"
}

type Form = {
  id: string
  name: string
  submissions: number
  dateCreated: string
  submissionData?: Submission[]
}

const mockSubmissions: Record<string, Submission[]> = {
  "1": [
    { id: "s1", submittedAt: "2024-02-10 14:30", email: "john@example.com", name: "John Doe", status: "New" },
    { id: "s2", submittedAt: "2024-02-10 10:15", email: "jane@example.com", name: "Jane Smith", status: "Reviewed" },
    { id: "s3", submittedAt: "2024-02-09 16:45", email: "bob@example.com", name: "Bob Wilson", status: "Responded" },
  ],
  "2": [
    { id: "s4", submittedAt: "2024-02-11 09:20", email: "alice@example.com", name: "Alice Johnson", status: "New" },
    { id: "s5", submittedAt: "2024-02-10 13:55", email: "charlie@example.com", name: "Charlie Brown", status: "New" },
  ],
  "3": [
    { id: "s6", submittedAt: "2024-02-11 11:30", email: "david@example.com", name: "David Lee", status: "Reviewed" },
  ],
}

const mockForms: Form[] = [
  { id: "1", name: "Contact Us", submissions: 842, dateCreated: "2023-11-15" },
  { id: "2", name: "Newsletter Signup", submissions: 634, dateCreated: "2023-12-01" },
  { id: "3", name: "Product Inquiry", submissions: 521, dateCreated: "2023-12-10" },
  { id: "4", name: "Support Request", submissions: 412, dateCreated: "2023-12-18" },
  { id: "5", name: "Partnership Form", submissions: 287, dateCreated: "2024-01-05" },
  { id: "6", name: "Demo Request", submissions: 356, dateCreated: "2024-01-12" },
  { id: "7", name: "Job Application", submissions: 198, dateCreated: "2024-01-20" },
  { id: "8", name: "Feedback Survey", submissions: 445, dateCreated: "2024-01-28" },
]

type SortKey = keyof Form
type SortOrder = "asc" | "desc"

export default function FormsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("dateCreated")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")
  const router = useRouter()

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("asc")
    }
  }

  const filteredAndSortedForms = useMemo(() => {
    const filtered = mockForms.filter((form) => {
      const query = searchQuery.toLowerCase()
      return form.name.toLowerCase().includes(query)
    })

    filtered.sort((a, b) => {
      const aValue = a[sortKey]
      const bValue = b[sortKey]

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
      return 0
    })

    return filtered
  }, [searchQuery, sortKey, sortOrder])

  const handleFormClick = (formId: string) => {
    router.push(`/forms/${formId}`)
  }

  return (
    <SidebarInset>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Forms</BreadcrumbPage>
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
                  <CardTitle className="text-2xl">Forms</CardTitle>
                  <CardDescription className="mt-2 text-base">
                    View and manage all your forms and their submissions
                  </CardDescription>
                </div>
                <Link href="/forms/new">
                  <Button size="lg">
                    <Plus className="mr-2 h-5 w-5" />
                    Create Form
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="mb-8">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search forms by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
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
                        <Button variant="ghost" onClick={() => handleSort("submissions")} className="h-10 px-3">
                          Number of Submissions
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("dateCreated")} className="h-10 px-3">
                          Date Created
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAndSortedForms.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3} className="h-32 text-center text-base">
                          No forms found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAndSortedForms.map((form) => (
                        <TableRow
                          key={form.id}
                          className="cursor-pointer hover:bg-accent transition-colors"
                          onClick={() => handleFormClick(form.id)}
                        >
                          <TableCell className="font-medium">{form.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="text-sm px-3 py-1">
                              {form.submissions.toLocaleString()}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(form.dateCreated).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-6 text-base text-muted-foreground">
                Showing {filteredAndSortedForms.length} of {mockForms.length} forms
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  )
}
