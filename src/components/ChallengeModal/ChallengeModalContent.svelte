<script lang="ts">

    import ChallengeModalImagesRow from "./ChallengeModalImagesRow.svelte";

    export let isHidden = false;

    let rowCount = 4, colCount = 4;

</script>

<div id="vcaptcha-content-container" class="vcaptcha-global-flex-center vcaptcha-global-w-100" style="visibility: {isHidden ? "hidden" : "visible"};">
    <div>
        {#each {length: rowCount} as _, i}
        <ChallengeModalImagesRow rowIndex={i} {colCount}/>
        {/each}
    </div>
</div>
