"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ArrowUpDown, Download } from "lucide-react"
import { useState, useMemo } from "react"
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

type Submission = {
  id: string
  name: string
  email: string
  message: string
  submittedAt: string
  status: "New" | "Reviewed" | "Responded"
}

const mockSubmissions: Record<string, Submission[]> = {
  "1": [
    {
      id: "1",
      name: "Alice Cooper",
      email: "alice@example.com",
      message: "I have a question about your services...",
      submittedAt: "2024-02-10T10:30:00",
      status: "Reviewed",
    },
    {
      id: "2",
      name: "Bob Martin",
      email: "bob.m@email.com",
      message: "Can you provide more information about pricing?",
      submittedAt: "2024-02-10T14:20:00",
      status: "Responded",
    },
    {
      id: "3",
      name: "Carol White",
      email: "carol.w@company.com",
      message: "I would like to schedule a consultation...",
      submittedAt: "2024-02-11T09:15:00",
      status: "New",
    },
    {
      id: "4",
      name: "Dan Brown",
      email: "dan.brown@firm.com",
      message: "Looking for enterprise solutions.",
      submittedAt: "2024-02-11T11:45:00",
      status: "New",
    },
    {
      id: "5",
      name: "Eve Taylor",
      email: "eve.t@business.com",
      message: "Need support with implementation.",
      submittedAt: "2024-02-11T16:30:00",
      status: "Reviewed",
    },
  ],
  "2": [
    {
      id: "6",
      name: "Frank Miller",
      email: "frank@email.com",
      message: "Subscribe me to your newsletter",
      submittedAt: "2024-02-09T08:00:00",
      status: "Responded",
    },
    {
      id: "7",
      name: "Grace Lee",
      email: "grace.lee@mail.com",
      message: "Interested in weekly updates",
      submittedAt: "2024-02-10T12:00:00",
      status: "Responded",
    },
  ],
}

const formNames: Record<string, string> = {
  "1": "Contact Us",
  "2": "Newsletter Signup",
  "3": "Product Inquiry",
  "4": "Support Request",
  "5": "Partnership Form",
  "6": "Demo Request",
  "7": "Job Application",
  "8": "Feedback Survey",
}

type SortKey = keyof Submission
type SortOrder = "asc" | "desc"

export default function FormSubmissionsPage({ params }: { params: { id: string } }) {
  const formId = params.id
  const [searchQuery, setSearchQuery] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("submittedAt")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [exportOption, setExportOption] = useState("all")

  const formName = formNames[formId] || "Form"
  const submissions = mockSubmissions[formId] || []

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("asc")
    }
  }

  const filteredAndSortedSubmissions = useMemo(() => {
    const filtered = submissions.filter((submission) => {
      const query = searchQuery.toLowerCase()
      return (
        submission.name.toLowerCase().includes(query) ||
        submission.email.toLowerCase().includes(query) ||
        submission.message.toLowerCase().includes(query)
      )
    })

    filtered.sort((a, b) => {
      const aValue = a[sortKey]
      const bValue = b[sortKey]

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
      return 0
    })

    return filtered
  }, [submissions, searchQuery, sortKey, sortOrder])

  const exportToCSV = () => {
    const dataToExport = exportOption === "all" ? submissions : filteredAndSortedSubmissions

    const headers = ["Name", "Email", "Message", "Submitted At", "Status"]
    const csvContent = [
      headers.join(","),
      ...dataToExport.map((submission) =>
        [
          `"${submission.name}"`,
          `"${submission.email}"`,
          `"${submission.message.replace(/"/g, '""')}"`,
          `"${new Date(submission.submittedAt).toLocaleString()}"`,
          `"${submission.status}"`,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `${formName.replace(/\s+/g, "-")}-submissions.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setExportDialogOpen(false)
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
                <BreadcrumbLink href="/forms">Forms</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{formName}</BreadcrumbPage>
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
                  <CardTitle className="text-2xl">{formName} - Submissions</CardTitle>
                  <CardDescription className="mt-2 text-base">View all submissions for this form</CardDescription>
                </div>
                <Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg">
                      <Download className="mr-2 h-5 w-5" />
                      Export
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Export Submissions</DialogTitle>
                      <DialogDescription>Choose which submissions to export as CSV</DialogDescription>
                    </DialogHeader>
                    <div className="py-6">
                      <RadioGroup value={exportOption} onValueChange={setExportOption} className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="all" id="all" />
                          <Label htmlFor="all" className="text-base">
                            Export all submissions ({submissions.length} total)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <RadioGroupItem value="filtered" id="filtered" />
                          <Label htmlFor="filtered" className="text-base">
                            Export filtered submissions ({filteredAndSortedSubmissions.length} filtered)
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
            </CardHeader>
            <CardContent className="pt-0">
              <div className="mb-8">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search submissions by name, email, or message..."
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
                        <Button variant="ghost" onClick={() => handleSort("email")} className="h-10 px-3">
                          Email
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("submittedAt")} className="h-10 px-3">
                          Submitted At
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button variant="ghost" onClick={() => handleSort("status")} className="h-10 px-3">
                          Status
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAndSortedSubmissions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-32 text-center text-base">
                          No submissions found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAndSortedSubmissions.map((submission) => (
                        <TableRow key={submission.id}>
                          <TableCell className="font-medium">{submission.name}</TableCell>
                          <TableCell>{submission.email}</TableCell>
                          <TableCell className="max-w-md truncate">{submission.message}</TableCell>
                          <TableCell>{new Date(submission.submittedAt).toLocaleString()}</TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium ${
                                submission.status === "New"
                                  ? "bg-primary/10 text-primary"
                                  : submission.status === "Reviewed"
                                    ? "bg-muted text-muted-foreground"
                                    : "bg-accent text-accent-foreground"
                              }`}
                            >
                              {submission.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-6 text-base text-muted-foreground">
                Showing {filteredAndSortedSubmissions.length} of {submissions.length} submissions
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarInset>
  )
}
