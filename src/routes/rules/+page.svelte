<script>
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import BackLink from "$lib/components/back-link.svelte";
</script>

<svelte:head>
  <title>Rules</title>
</svelte:head>

<main class="px-4 pb-16">
  <ContentWrapper variant="top" class="mx-auto prose max-w-4xl prose-invert">
    <header>
      <BackLink />
      <h1 class="mb-2">Rules</h1>
    </header>
    <ul>
      <li>
        Treat others with kindness. Harassment, hate speech, and toxic behaviour are not tolerated
      </li>
      <li>
        Mods, hacks, or exploits that provide an unfair advantage (X-ray, fly hacks, etc.) are not
        allowed
      </li>
      <li>Do not destroy or alter another player's builds without their permission</li>
      <li>Do not take items from other players' chests or inventories without consent</li>
      <li>
        Quality of life mods such as litematica, tweakeroo, minimaps, etc. are allowed, if you are
        unsure if a mod is allowed or not, just ask!
      </li>
      <li>
        Respect builds, do not build directly adjacent to another player's build without asking
      </li>
      <li>One account per person</li>
    </ul>
  </ContentWrapper>
</main>
