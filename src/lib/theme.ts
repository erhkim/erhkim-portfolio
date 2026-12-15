const storageKey = "theme"

export type StoredTheme = "dark" | "light"

function storageUnavailable(error: unknown) {
  return error instanceof DOMException || error instanceof TypeError
}

export function persistTheme(theme: StoredTheme) {
  try {
    localStorage.setItem(storageKey, theme)
  } catch (error) {
    if (!storageUnavailable(error)) throw error
  }
}

export const themeBootScript = `let theme
try {
  theme = localStorage.getItem(${JSON.stringify(storageKey)})
} catch (error) {
  if (!(error instanceof DOMException || error instanceof TypeError)) throw error
}
document.documentElement.classList.toggle(
  "dark",
  theme === "dark" ||
    (theme !== "light" &&
      matchMedia("(prefers-color-scheme: dark)").matches)
)
`
