import { z } from "astro/zod"
import { defineAction } from "astro:actions"

import { getCustomCss, setCustomCss } from "~/lib/theme"

export const theme = {
  get: defineAction({
    handler: async () => {
      return await getCustomCss()
    },
  }),
  set: defineAction({
    input: z.object({
      css: z.string().max(100_000),
    }),
    handler: async ({ css }) => {
      const normalized = css.trim() === "" ? "" : css
      await setCustomCss(normalized)
      return normalized
    },
  }),
}
