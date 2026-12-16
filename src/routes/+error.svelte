<script lang="ts">
  import { page } from "$app/state";
  import spin from "$lib/assets/chibi-netbrum-1024-spin.gif";
</script>

<section class="mx-auto my-auto prose p-4 text-center prose-invert">
  <img
    src={spin}
    alt="Chibi character spinning"
    class="chaotic-image fixed top-1/2 left-1/2 mx-auto size-48"
  />
  <h2>Oh no! An error seems to occurred!</h2>
  <p>{page.error?.message ?? "Unknown error"}</p>
</section>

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
