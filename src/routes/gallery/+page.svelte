<script lang="ts">
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import type { GalleryImage } from "$lib/types.js";
  import GalleryImageViewer from "$lib/components/gallery-image-viewer.svelte";
  import BackLink from "$lib/components/back-link.svelte";

  let { data } = $props();

  let imagesByMonth = $derived.by(() => {
    return data.images.reduce((a, b) => {
      const key = new Date(b.taken_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long"
      });

      const images = a.get(key) ?? [];
      images.push(b);

      a.set(key, images);
      return a;
    }, new Map<string, GalleryImage[]>());
  });
</script>

<svelte:head>
  <title>Gallery</title>
</svelte:head>

<main class="px-4 pb-16">
  <ContentWrapper variant="top" class="mx-auto prose max-w-7xl prose-invert">
    <header>
      <BackLink />
      <h1 class="mb-2">Gallery</h1>
      <p>You can click the images for fullscreen :-)</p>
    </header>
    {#each imagesByMonth.entries() as [month, images] (month)}
      <div>
        <h3>{month}</h3>
        <div class="grid-col-1 grid gap-16 md:grid-cols-2 lg:grid-cols-3">
          {#each images as image (image.id)}
            <GalleryImageViewer {image} />
          {/each}
        </div>
      </div>
    {/each}
  </ContentWrapper>
</main>
