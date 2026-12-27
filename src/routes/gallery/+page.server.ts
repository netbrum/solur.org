import { db } from "$lib/server/database";
import type { GalleryImage } from "$lib/types";

export async function load() {
  const images = db
    .prepare("SELECT id, path, description, taken_at FROM gallery ORDER BY taken_at DESC;")
    .all() as GalleryImage[];

  return {
    images
  };
}
