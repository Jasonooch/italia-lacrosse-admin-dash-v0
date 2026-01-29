"use client"

import { FilteredContactsPage } from "@/components/filtered-contacts-page"

export default function MensU20Page() {
  return (
    <FilteredContactsPage 
      title="Men's U20 Player Pool"
      description="View and manage all contacts in the Men's U20 team"
      gender="Men's"
      team="Men's U20"
    />
  )
}
