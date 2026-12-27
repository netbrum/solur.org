<script lang="ts">
  import CopyIcon from "@lucide/svelte/icons/copy";
  import CheckIcon from "@lucide/svelte/icons/check";
  import { onDestroy } from "svelte";

  interface Props {
    text: string;
  }

  let { text }: Props = $props();

  let copied = $state(false);

  let timeout = $state<NodeJS.Timeout>();

  const onClick = () => {
    copied = true;
    navigator.clipboard.writeText(text);
    timeout = setTimeout(() => {
      copied = false;
    }, 2500);
  };

  onDestroy(() => {
    if (timeout) {
      clearTimeout(timeout);
    }
  });
</script>

<div
  style="font-family: 'Silkscreen', serif;"
  class="flex w-fit items-center gap-2.5 rounded bg-black/50 px-4 py-2"
>
  <span>
    {text}
  </span>
  <button class="text-gray-500 hover:text-gray-400" onclick={onClick}>
    {#if copied}
      <CheckIcon class="size-4" />
    {:else}
      <CopyIcon class="size-4" />
    {/if}
  </button>
</div>
