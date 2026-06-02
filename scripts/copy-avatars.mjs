import { copyFileSync, existsSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..")
const dst = join(projectRoot, "public", "images", "avatars")

const sources = [
  join(
    process.env.CURSOR_ASSETS_DIR ??
      "C:/Users/AP/.cursor/projects/c-Users-AP-Documents-Web-Projekte/assets",
    "customer-1.jpg"
  ),
  join(
    process.env.CURSOR_ASSETS_DIR ??
      "C:/Users/AP/.cursor/projects/c-Users-AP-Documents-Web-Projekte/assets",
    "customer-2.jpg"
  ),
  join(
    process.env.CURSOR_ASSETS_DIR ??
      "C:/Users/AP/.cursor/projects/c-Users-AP-Documents-Web-Projekte/assets",
    "customer-3.jpg"
  )
]

mkdirSync(dst, { recursive: true })

sources.forEach((src, index) => {
  const name = `customer-${index + 1}.jpg`
  const target = join(dst, name)

  if (!existsSync(src)) {
    console.error(`Quelle fehlt: ${src}`)
    process.exit(1)
  }

  copyFileSync(src, target)
  console.log(`OK ${name} -> ${target}`)
})
