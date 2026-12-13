import { getCollection, type CollectionEntry } from "astro:content"

export type Note = CollectionEntry<"notes">

export async function getNotes() {
  const notes = await getCollection("notes")
  return notes.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id)
  )
}

export function formatDate(date: Date, full = false) {
  return date.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: full ? "long" : "short",
    day: "numeric",
    year: full ? "numeric" : undefined,
  })
}
