import { useMutation, useQuery } from "@tanstack/react-query"
import { actions } from "astro:actions"
import { PaletteIcon, RotateCcwIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { Button } from "~/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "~/components/ui/field"
import { Textarea } from "~/components/ui/textarea"
import { queryClient } from "~/lib/store"

const applyCustomCss = (css: string) => {
  let style = document.getElementById("custom-theme-css")
  if (!style) {
    style = document.createElement("style")
    style.id = "custom-theme-css"
    document.head.append(style)
  }
  style.textContent = css
}

export const ThemeButton = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [css, setCss] = useState("")

  const themeQuery = useQuery(
    {
      queryKey: ["theme"],
      queryFn: async () => {
        const res = await actions.theme.get()
        if (res.error) throw new Error(res.error.message)
        return res.data
      },
      enabled: isOpen,
    },
    queryClient,
  )

  useEffect(() => {
    if (themeQuery.data !== undefined) setCss(themeQuery.data)
  }, [themeQuery.data])

  const saveMutation = useMutation(
    {
      mutationFn: async (newCss: string) => {
        const res = await actions.theme.set({ css: newCss })
        if (res.error) throw new Error(res.error.message)
        return res.data
      },
      onSuccess: (savedCss) => {
        applyCustomCss(savedCss)
        queryClient.setQueryData(["theme"], savedCss)
        toast.success("Theme updated")
        setIsOpen(false)
      },
      onError: () => {
        toast.error("An error occurred while updating theme")
      },
    },
    queryClient,
  )

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button>
            <PaletteIcon /> Theme
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Theme</DialogTitle>
        </DialogHeader>
        {themeQuery.isLoading ? (
          <div>Loading...</div>
        ) : themeQuery.isError ? (
          <div>Error loading theme: {themeQuery.error?.message}</div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              saveMutation.mutate(css)
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="custom-css">Custom CSS</FieldLabel>
                <FieldDescription>
                  Override the theme CSS variables, for example{" "}
                  <code>{":root { --primary: oklch(0.55 0.2 250); }"}</code>. Use{" "}
                  <code>@media (prefers-color-scheme: dark)</code> for dark mode overrides.
                </FieldDescription>
                <Textarea
                  id="custom-css"
                  value={css}
                  onChange={(e) => setCss(e.target.value)}
                  placeholder={":root {\n  --primary: oklch(0.55 0.2 250);\n}"}
                  className="min-h-64 font-mono text-xs"
                />
              </Field>
              <div className="ml-auto flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCss("")}
                  disabled={saveMutation.isPending || css === ""}
                >
                  <RotateCcwIcon /> Reset
                </Button>
                <Button type="submit" disabled={saveMutation.isPending}>
                  Save
                </Button>
              </div>
            </FieldGroup>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
