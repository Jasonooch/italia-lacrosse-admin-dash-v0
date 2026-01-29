"use client"

import { FilteredContactsPage } from "@/components/filtered-contacts-page"

export default function WomensSeniorPage() {
  return (
    <FilteredContactsPage 
      title="Women's Senior Player Pool"
      description="View and manage all contacts in the Women's Senior team"
      gender="Women's"
      team="Women's Senior"
    />
  )
}
