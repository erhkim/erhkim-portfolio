import type { ComponentProps } from "react"
import { Table, TableCell, TableHead } from "@/components/ui/table"

export function ListingTable(props: ComponentProps<"table">) {
  return <Table className="not-prose" {...props} />
}

export function ListingHead(props: ComponentProps<"th">) {
  return (
    <TableHead
      scope="col"
      className="first:w-20 first:pl-0 last:pr-0 last:text-right max-sm:last:hidden"
      {...props}
    />
  )
}

export function ListingCell(props: ComponentProps<"td">) {
  return (
    <TableCell
      className="wrap-anywhere whitespace-normal first:pl-0 first:whitespace-nowrap last:max-w-48 last:pr-0 last:text-right max-sm:last:hidden [&_a]:font-sans [&_a]:text-base [&_a:hover]:underline"
      {...props}
    />
  )
}
