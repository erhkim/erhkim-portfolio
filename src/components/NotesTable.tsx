import {
  ListingTable,
  ListingHead,
  ListingCell,
} from "@/components/ListingTable"
import { TableBody, TableHeader, TableRow } from "@/components/ui/table"
import { formatDate, type Note } from "@/lib/notes"

export function NotesTable({ notes, label }: { notes: Note[]; label: string }) {
  return (
    <ListingTable aria-label={label}>
      <TableHeader>
        <TableRow>
          <ListingHead>date</ListingHead>
          <ListingHead>note</ListingHead>
          <ListingHead>tags</ListingHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {notes.map(({ id, data }) => (
          <TableRow key={id}>
            <ListingCell>
              <time
                dateTime={data.date.toISOString()}
                title={formatDate(data.date, true)}
              >
                {formatDate(data.date)}
              </time>
            </ListingCell>
            <ListingCell>
              <a href={`/notes/${id}/`}>{data.title}</a>
            </ListingCell>
            <ListingCell>{data.tags.join(", ")}</ListingCell>
          </TableRow>
        ))}
      </TableBody>
    </ListingTable>
  )
}
