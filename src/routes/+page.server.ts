import { MINECRAFT_HOST } from "$lib/consts";
import { db } from "$lib/server/database";
import type { GalleryImage, Minecraft, NewsPreview } from "$lib/types";

export async function load(event) {
  const minecraft: Promise<Minecraft> = fetch(`https://api.mcsrvstat.us/3/${MINECRAFT_HOST}`).then(
    async (response) => await response.json()
  );

  const news = db
    .prepare(
      "SELECT id, title, preview, published_at FROM newsletter ORDER BY published_at DESC LIMIT 2;"
    )
    .all() as NewsPreview[];

  const images = db
    .prepare("SELECT id, path, description, taken_at FROM gallery ORDER BY taken_at DESC LIMIT 2;")
    .all() as GalleryImage[];

  const wonderland = event.cookies.get("wonderland");

  return {
    minecraft,
    news,
    images,
    wonderland: wonderland === "true"
  };
}
