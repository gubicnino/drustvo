import "server-only";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import hikesData from "@/content/hikes.json";
import type { Hike } from "@/types";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

/** Images used by the site layout itself — never shown in the gallery. */
const SITE_ASSETS = new Set(["logo.png", "thumbnail.jpg", "pridruzi-se.jpg"]);

function hashFile(fileName: string): string {
  return createHash("md5").update(readFileSync(path.join(UPLOADS_DIR, fileName))).digest("hex");
}

/**
 * Uploaded images (in public/uploads) that are not attached to any hike.
 * Images belonging to any hike — published or not — are excluded, as are the
 * site's own assets. Byte-identical files (the same photo uploaded twice) are
 * shown only once. Runs at build time; new uploads appear after the redeploy.
 */
export function getStandaloneUploads(): string[] {
  let files: string[];
  try {
    files = readdirSync(UPLOADS_DIR).filter((f) => IMAGE_EXT.test(f));
  } catch {
    return [];
  }

  const hikes = hikesData.hikes as Hike[];
  const referenced = new Set(
    hikes.flatMap((h) => [h.image, ...h.images]).map((p) => p.replace(/^\/uploads\//, "")),
  );

  const excluded = files.filter((f) => SITE_ASSETS.has(f) || referenced.has(f));
  const seen = new Set(excluded.map(hashFile));

  const result: string[] = [];
  for (const f of files.filter((f) => !excluded.includes(f)).sort()) {
    const hash = hashFile(f);
    if (seen.has(hash)) continue;
    seen.add(hash);
    result.push(`/uploads/${f}`);
  }
  return result;
}
