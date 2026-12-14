import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDate, type Note } from "@/lib/notes"

export function NotesTable({ notes, label }: { notes: Note[]; label: string }) {
  return (
    <Table aria-label={label}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col" className="w-20 pl-0">
            date
          </TableHead>
          <TableHead scope="col">note</TableHead>
          <TableHead scope="col" className="pr-0 text-right max-sm:hidden">
            tags
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {notes.map(({ id, data }) => (
          <TableRow key={id}>
            <TableCell className="py-3 pl-0">
              <time
                dateTime={data.date.toISOString()}
                title={formatDate(data.date, true)}
              >
                {formatDate(data.date)}
              </time>
            </TableCell>
            <TableCell className="wrap-anywhere whitespace-normal">
              <a
                href={`/notes/${id}/`}
                className="font-sans text-base hover:underline"
              >
                {data.title}
              </a>
            </TableCell>
            <TableCell className="max-w-48 pr-0 text-right wrap-anywhere whitespace-normal max-sm:hidden">
              {data.tags.join(", ")}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
