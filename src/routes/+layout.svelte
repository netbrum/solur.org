<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.png";
  import "@fontsource-variable/outfit/wght.css";
  import "@fontsource/silkscreen";
  import background from "$lib/assets/wall-10x5x1.png";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen flex-col overflow-hidden" style="background: url({background});">
  {@render children()}
</div>

<style>
  :global(body) {
    font-family: "Outfit Variable", sans-serif;
  }

  :global(h1, h2, h3, h4, h5, h6, a) {
    font-family: "Silkscreen", serif;
  }
</style>
