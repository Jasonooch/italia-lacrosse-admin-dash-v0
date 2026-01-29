"use client"

import { FilteredContactsPage } from "@/components/filtered-contacts-page"

export default function MensSeniorPage() {
  return (
    <FilteredContactsPage 
      title="Men's Senior Player Pool"
      description="View and manage all contacts in the Men's Senior team"
      gender="Men's"
      team="Men's Senior"
    />
  )
}
