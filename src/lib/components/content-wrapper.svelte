<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    children: Snippet;
    variant?: "floating" | "top";
    class?: string;
  }

  let { children, variant = "floating", class: className }: Props = $props();
</script>

<div
  class="border-2 border-amber-900/30 bg-amber-950/10 px-10 pt-10 pb-16 shadow-[7px_7px_0px_0px_rgb(0_0_0/0.7)] ring-3 ring-black backdrop-blur-[2px] ring-inset {variant ===
  'top'
    ? 'border-t-0'
    : ''} {className} flex flex-col"
>
  {@render children()}
</div>
