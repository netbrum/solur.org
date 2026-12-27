<script lang="ts">
  import BackLink from "$lib/components/back-link.svelte";
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import NewsletterPreview from "$lib/components/newsletter-preview.svelte";

  let { data } = $props();
</script>

<svelte:head>
  <title>Newsletter</title>
</svelte:head>

<main class="px-4 pb-16">
  <ContentWrapper variant="top" class="mx-auto prose max-w-4xl prose-invert">
    <header>
      <BackLink />
      <h1>Newsletter</h1>
    </header>
    <div class="grid-col-1 grid gap-16 md:grid-cols-2">
      {#each data.news as news (news.id)}
        <NewsletterPreview {...news} />
      {/each}
    </div>
  </ContentWrapper>
</main>
