"use client"

import { FilteredContactsPage } from "@/components/filtered-contacts-page"

export default function WomensU20Page() {
  return (
    <FilteredContactsPage 
      title="Women's U20 Player Pool"
      description="View and manage all contacts in the Women's U20 team"
      gender="Women's"
      team="Women's U20"
    />
  )
}
