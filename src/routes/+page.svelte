<script lang="ts">
  import { resolve } from "$app/paths";
  import banner from "$lib/assets/banner.avif";
  import wave from "$lib/assets/chibi-netbrum-1024-wave.gif";
  import vine from "$lib/assets/vine.png";
  import logo from "$lib/assets/logo_full.svg";
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import CopyField from "$lib/components/copy-field.svelte";
  import GalleryImageViewer from "$lib/components/gallery-image-viewer.svelte";
  import NewsletterPreview from "$lib/components/newsletter-preview.svelte";

  let { data } = $props();
</script>

<svelte:head>
  <title>Solur</title>
  <meta
    name="description"
    content="This is a laid-back, long term Minecraft project that focuses on the nostalgia you get by having the same world for many years"
  />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Solur" />
  <meta property="og:title" content="Solur" />
  <meta
    property="og:description"
    content="This is a laid-back, long term Minecraft project that focuses on the nostalgia you get by having the same world for many years"
  />
  <meta property="og:url" content="https://solur.org" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="relative hidden lg:block">
  {#if !data.wonderland}
    <a
      class="absolute top-[18%] left-[16%] z-50 size-2"
      href={resolve("/wonderland")}
      aria-label="wonderland"
    ></a>
  {/if}
  <img
    src={banner}
    alt="Banner featuring multiple minecraft screenshots"
    class="w-full brightness-40 select-none"
    fetchpriority="high"
  />
  <img
    src={logo}
    alt="Solur SMP logo"
    class="absolute top-1/2 left-1/2 z-100 size-64 -translate-1/2 xl:size-82 2xl:size-96"
  />
  <img
    src={wave}
    alt="Chibi character waving"
    class="absolute bottom-0 left-0 z-100 size-32 translate-y-1/3 md:size-64"
  />
  <div class="hidden xl:block">
    <img src={vine} alt="Vine" class="absolute top-full left-13 z-50" />
    <img src={vine} alt="Vine" class="absolute top-[calc(100%+128px)] left-13 z-50" />
    <img src={vine} alt="Vine" class="absolute top-[calc(100%+256px)] left-13 z-50" />
    <img src={vine} alt="Vine" class="absolute top-[calc(100%+384px)] left-13 z-50" />
    <img src={vine} alt="Vine" class="absolute top-[calc(100%+512px)] left-13 z-50" />
  </div>
</div>

<main class="px-4 pb-16">
  <ContentWrapper variant="top" class="mx-auto prose max-w-5xl space-y-16 prose-invert">
    <div class="lg:hidden">
      <img src={logo} alt="Solur SMP logo" class="mx-auto size-78" />
    </div>
    <section>
      <h1 class="mb-0!">Solur</h1>
      <p>
        This is a laid-back, long term Minecraft project that focuses on the nostalgia you get by
        having the same world for many years. The concept is simple: you can jump back in anytime
        you want, whether that's daily or just once a year!
      </p>
      <p>The server is not open to the public and it likely never will be.</p>
      <CopyField text="minecraft.solur.org" />
    </section>
    <section>
      <header class="mb-8 flex items-center justify-between gap-2.5">
        <h2 class="my-0!">Latest news</h2>
        <a href={resolve("/newsletter")}>View all &gt;</a>
      </header>
      <div class="grid-col-1 grid gap-16 md:grid-cols-2">
        {#each data.news as news (news.id)}
          <NewsletterPreview {...news} />
        {/each}
      </div>
    </section>
    <section>
      <header class="mb-8 flex items-center justify-between gap-2.5">
        <h2 class="my-0!">Latest images</h2>
        <a style="font-family: 'Silkscreen', serif;" href={resolve("/gallery")}>View all &gt;</a>
      </header>
      <div class="grid-col-1 grid gap-16 md:grid-cols-2">
        {#each data.images as image (image.id)}
          <GalleryImageViewer {image} />
        {/each}
      </div>
    </section>
    <section
      class="prose-xl grid grid-cols-1 items-start gap-16 md:grid-cols-2 md:place-items-center"
    >
      <div class="flex h-full flex-col">
        {#await data.minecraft}
          <h3 class="my-0!">Minecraft</h3>
          <p>Loading...</p>
        {:then minecraft}
          {#if minecraft.online}
            <h3 class="my-0!">
              Minecraft
              <span class="text-lg">v{minecraft.version}</span>
            </h3>
            <a class="text-base" target="_blank" href="https://bluemap.solur.org"
              >Check out our bluemap!</a
            >
            <div>
              <p>
                <span class="font-semibold">
                  {minecraft.players.online}
                </span>
                {minecraft.players.online === 1 ? "player" : "players"} online
              </p>
              {#if minecraft.players.list}
                <div class="grid grid-cols-5 gap-2">
                  {#each minecraft.players.list as player (player.uuid)}
                    <img
                      class="m-0! size-8"
                      src={`https://mc-heads.net/avatar/${player.uuid}`}
                      alt={`${player.name} head`}
                    />
                  {/each}
                </div>
              {/if}
            </div>
          {:else}
            <h3 class="my-0!">Minecraft</h3>
            <p>Server offline Σ(°ロ°)</p>
          {/if}
        {:catch}
          <h3 class="my-0!">Minecraft</h3>
          <p>Error loading server information</p>
        {/await}
        <small class="mt-auto block">
          <a href={resolve("/rules")}>View rules</a>
        </small>
      </div>
      <div>
        <h3 class="my-0!">Mods*</h3>
        <ul class="text-base">
          <li>
            <a target="_blank" href="https://modrinth.com/mod/P7dR8mSH">Fabric API</a> [0.169.0+26.3]
            by FabricMC
          </li>
          <li>
            <a target="_blank" href="https://modrinth.com/mod/9dzLWnmZ">Camerapture</a> [1.10.15] by chrrrs
          </li>
          <li>
            <a target="_blank" href="https://modrinth.com/mod/BITzwT7B">ClickVillagers</a> [1.6.7+26.3-fabric]
            by Clickism
          </li>
          <li>
            <a target="_blank" href="https://modrinth.com/mod/YOs4tZea">Joy of Painting</a> [26.3-1.0.0]
            by xerca
          </li>
          <li>
            <a target="_blank" href="https://modrinth.com/mod/LOpKHB2A">Waystones</a> [26.3.0.4] by BlayTheNinth
          </li>
        </ul>
        <small>
          * Required mods only,
          <a href={resolve("/mods")}>view all mods</a>
        </small>
      </div>
    </section>
  </ContentWrapper>
</main>
