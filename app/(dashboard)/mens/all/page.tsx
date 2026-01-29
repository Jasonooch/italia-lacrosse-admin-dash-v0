"use client"

import { FilteredContactsPage } from "@/components/filtered-contacts-page"

export default function MensAllPage() {
  return (
    <FilteredContactsPage 
      title="Men's All Contacts"
      description="View and manage all men's contacts across all teams"
      gender="Men's"
    />
  )
}
