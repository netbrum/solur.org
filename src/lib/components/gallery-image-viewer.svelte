<script lang="ts">
  import type { GalleryImage } from "$lib/types";
  import { lazyLoad } from "$lib/lazy.js";

  interface Props {
    image: GalleryImage;
  }

  let { image }: Props = $props();
</script>

<div class="text-center">
  <button onclick={(e) => e.currentTarget.requestFullscreen()}>
    <img
      use:lazyLoad={image.path}
      class="my-2! transition-opacity duration-1000"
      src={image.path}
      alt={image.description}
    />
  </button>
  {#if image.description}
    <p style="font-family: 'Silkscreen', serif;" class="my-0!">{image.description}</p>
  {/if}
  <small>
    {new Date(image.taken_at).toLocaleString(undefined, {
      dateStyle: "long",
      timeStyle: "medium"
    })}
  </small>
</div>
