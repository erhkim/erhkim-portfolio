import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { persistTheme } from "@/lib/theme"

export function ThemeToggle() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark")
    persistTheme(dark ? "dark" : "light")
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle color theme"
      onClick={toggleTheme}
    >
      <Sun aria-hidden="true" className="hidden dark:block" />
      <Moon aria-hidden="true" className="dark:hidden" />
    </Button>
  )
}
