<script lang="ts">
  import BackLink from "$lib/components/back-link.svelte";
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import SvelteMarkdown from "@humanspeak/svelte-markdown";

  let { data } = $props();

  let news = $derived(data.news);
</script>

<svelte:head>
  <title>{news.title}</title>
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Solur" />
  <meta property="og:title" content={news.title} />
  <meta property="og:description" content={news.preview} />
  <meta property="og:url" content={`https://solur.org/newsletter/${news.id}`} />
  <meta property="article:published_time" content={new Date(news.published_at).toISOString()} />
</svelte:head>

<main class="px-4 pb-16">
  <ContentWrapper variant="top" class="mx-auto prose max-w-5xl prose-invert">
    <header>
      <BackLink />
      <h1>{news.title}</h1>
    </header>
    <SvelteMarkdown source={news.content} />
    <span class="text-sm"
      >{new Date(news.published_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric"
      })}</span
    >
  </ContentWrapper>
</main>
