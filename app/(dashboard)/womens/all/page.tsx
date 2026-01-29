"use client"

import { FilteredContactsPage } from "@/components/filtered-contacts-page"

export default function WomensAllPage() {
  return (
    <FilteredContactsPage 
      title="Women's All Contacts"
      description="View and manage all women's contacts across all teams"
      gender="Women's"
    />
  )
}
