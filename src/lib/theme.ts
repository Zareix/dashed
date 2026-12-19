import { eq } from "drizzle-orm"

import { db } from "~/lib/db"
import { settingTable } from "~/lib/db/schema"

const CUSTOM_CSS_KEY = "customCss"

export async function getCustomCss(): Promise<string> {
  const row = await db.query.settingTable.findFirst({
    where: eq(settingTable.key, CUSTOM_CSS_KEY),
  })
  return row?.value ?? ""
}

export async function setCustomCss(css: string): Promise<void> {
  if (css.trim() === "") {
    await db.delete(settingTable).where(eq(settingTable.key, CUSTOM_CSS_KEY))
    return
  }
  await db
    .insert(settingTable)
    .values({ key: CUSTOM_CSS_KEY, value: css })
    .onConflictDoUpdate({
      target: settingTable.key,
      set: { value: css },
    })
}
