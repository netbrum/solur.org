<script lang="ts">
  interface Props {
    text?: string;
  }

  let { text = "< BACK" }: Props = $props();
</script>

<button
  style="font-family: 'Silkscreen', serif;"
  aria-label="go back"
  class="cursor-pointer font-medium text-white underline"
  onclick={() => history.back()}
>
  {text}
</button>
