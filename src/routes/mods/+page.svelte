<script>
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import BackLink from "$lib/components/back-link.svelte";
</script>

<svelte:head>
  <title>Mods</title>
</svelte:head>

<main class="px-4 pb-16">
  <ContentWrapper variant="top" class="mx-auto prose max-w-4xl prose-invert">
    <header>
      <BackLink />
      <h1 class="mb-2">All mods</h1>
      <p>
        Mods marked with <span class="font-bold text-yellow-500">yellow</span> are required,
        <span class="font-bold text-white">white</span>
        are optional, and <span class="font-bold text-cyan-500">cyan</span> are server side only, so you
        don't need to install them yourself
      </p>
    </header>
    <ul>
      <li>
        <a target="_blank" class="text-yellow-500" href="https://modrinth.com/mod/P7dR8mSH"
          >Fabric API</a
        > [0.169.4+26.3] by FabricMC
      </li>
      <li>
        <a target="_blank" class="text-yellow-500" href="https://modrinth.com/mod/9dzLWnmZ"
          >Camerapture</a
        > [1.10.15] by chrrrs
      </li>
      <li>
        <a target="_blank" class="text-yellow-500" href="https://modrinth.com/mod/BITzwT7B"
          >ClickVillagers</a
        > [1.6.7+26.3-fabric] by Clickism
      </li>
      <li>
        <a target="_blank" class="text-yellow-500" href="https://modrinth.com/mod/YOs4tZea"
          >Joy of Painting</a
        > [26.3-1.0.0] by xerca
      </li>
      <li>
        <a target="_blank" class="text-yellow-500" href="https://modrinth.com/mod/LOpKHB2A"
          >Waystones</a
        > [26.3.0.4] by BlayTheNinth
      </li>
      <li>
        <a target="_blank" href="https://modrinth.com/mod/9eGKb6K1">Simple Voice Chat</a>
        [2.6.28+26.3] by Max Henkel
        <ul>
          <li>
            <a target="_blank" class="text-cyan-500" href="https://modrinth.com/mod/qsSP2ZZ0">
              Voice Chat Interaction
            </a>
            by Max Henkel
          </li>
        </ul>
      </li>
      <li>
        <a target="_blank" href="https://modrinth.com/mod/uCdwusMi">Distant Horizons</a> [3.4.1] by James
        Seibel, Leonardo Amato, Cola, coolGi, Ran, Leetom, pshsh
      </li>
      <li>
        <a target="_blank" href="https://modrinth.com/mod/vETxChiy">Headpat a Friend!</a> [1.0.8+26.3]
        by enjarai
      </li>
      <li>
        <a target="_blank" href="https://modrinth.com/mod/nvQzSEkH">Jade</a> [26.3.5+fabric] by Snownee
      </li>
      <li>
        <a target="_blank" href="https://modrinth.com/mod/u6dRKJwZ">Just Enough Items</a> [31.25.0.136]
        by mezz
      </li>
      <li>
        <a target="_blank" class="text-cyan-500" href="https://modrinth.com/mod/XoHTb2Ap">CalcMod</a
        > by js802025, shadeydo
      </li>
      <li>
        <a target="_blank" class="text-cyan-500" href="http://modrinth.com/mod/4sP0LXxp">
          VeinMiner - Enchantment
        </a> by Miraculixx
      </li>
      <li>
        <a target="_blank" class="text-cyan-500" href="http://modrinth.com/mod/AVq17PqV">
          Leaves Be Gone
        </a> by Fuzs, SHXRKIE, LunaPixelStudios
      </li>
      <li>
        <a target="_blank" class="text-cyan-500" href="http://modrinth.com/mod/Wnxd13zP">
          Clumps
        </a> by jaredlll08
      </li>
      <li>
        <a target="_blank" class="text-cyan-500" href="http://modrinth.com/mod/y8K2TFS3">
          AfkPlus
        </a> by sakura-ryoko
      </li>
    </ul>
  </ContentWrapper>
</main>
