<script lang="ts">
  import { page } from "$app/state";
  import spin from "$lib/assets/chibi-netbrum-1024-spin.gif";
  import ContentWrapper from "$lib/components/content-wrapper.svelte";
  import HomeLink from "$lib/components/home-link.svelte";
</script>

<ContentWrapper class="mx-auto my-auto prose text-center prose-invert">
  <img
    src={spin}
    alt="Chibi character spinning"
    class="chaotic-image pointer-events-none fixed top-1/2 left-1/2 mx-auto size-48 select-none z-100"
  />
  <h2>Oh no! An error seems to occurred!</h2>
  <p>{page.error?.message ?? "Unknown error"}</p>
  <HomeLink />
</ContentWrapper>

<style>
  .chaotic-image {
    animation: chaotic-flight 20s infinite linear;
  }

  @keyframes chaotic-flight {
    0% {
      transform: translate(-50%, -50%) rotate(0deg);
    }
    12% {
      transform: translate(calc(-50% + 50vw - 6rem), calc(-50% - 50vh + 6rem)) rotate(900deg);
    }
    25% {
      transform: translate(calc(-50% - 50vw + 6rem), calc(-50% + 50vh - 6rem)) rotate(1800deg);
    }
    39% {
      transform: translate(calc(-50% + 50vw - 6rem), calc(-50% + 50vh - 6rem)) rotate(2800deg);
    }
    53% {
      transform: translate(calc(-50% - 50vw + 6rem), calc(-50% - 50vh + 6rem)) rotate(3800deg);
    }
    68% {
      transform: translate(calc(-50% + 50vw - 6rem), -50%) rotate(4900deg);
    }
    84% {
      transform: translate(-50%, calc(-50% + 50vh - 6rem)) rotate(6100deg);
    }
    100% {
      transform: translate(-50%, -50%) rotate(7200deg);
    }
  }
</style>
