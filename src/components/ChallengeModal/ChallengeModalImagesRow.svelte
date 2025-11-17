<script lang="ts">
import ChallengeModalImage from "./ChallengeModalImage.svelte";

    export let rowIndex = 0;
    export let colCount = 3;

</script>

<div style="display: flex;">
    {#each {length: colCount} as _, i}
        <ChallengeModalImage {rowIndex} colIndex={i}/>
    {/each}
</div>
