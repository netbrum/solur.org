<script lang="ts">
  import { resolve } from "$app/paths";

  interface Props {
    text?: string;
  }

  let { text = "Go home" }: Props = $props();
</script>

<a href={resolve("/")} aria-label="go home">
  {text}
</a>
