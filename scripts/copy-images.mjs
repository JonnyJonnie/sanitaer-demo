import { copyFileSync, existsSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..")
const srcDir =
  process.env.CURSOR_ASSETS_DIR ??
  "C:/Users/AP/.cursor/projects/c-Users-AP-Documents-Web-Projekte/assets"
const publicDir = join(projectRoot, "public", "images")
const avatarDir = join(publicDir, "avatars")

const files = [
  "hero-bathroom.jpg",
  "service-badsanierung.jpg",
  "service-heating.jpg",
  "service-installation.jpg",
  "service-maintenance.jpg",
  "service-emergency.jpg",
  "service-kundendienst.jpg",
  "ref-bad-westerkappeln.jpg",
  "ref-heating-lotte.jpg",
  "ref-installation-osnabrueck.jpg",
  "customer-1.jpg",
  "customer-2.jpg",
  "customer-3.jpg"
]

if (!existsSync(srcDir)) {
  console.warn(`Quellordner nicht gefunden: ${srcDir}`)
  console.warn("Keine Bilder kopiert. Bitte CURSOR_ASSETS_DIR setzen oder Bilder manuell nach public/images legen.")
  process.exit(0)
}

mkdirSync(publicDir, { recursive: true })
mkdirSync(avatarDir, { recursive: true })

for (const file of files) {
  const src = join(srcDir, file)
  const isAvatar = file.startsWith("customer-")
  const target = join(isAvatar ? avatarDir : publicDir, file)

  if (!existsSync(src)) {
    console.warn(`Übersprungen (Quelle fehlt): ${src}`)
    continue
  }

  copyFileSync(src, target)
  console.log(`OK -> ${target}`)
}
