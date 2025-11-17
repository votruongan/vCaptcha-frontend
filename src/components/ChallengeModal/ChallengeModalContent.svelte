<script lang="ts">

    import ChallengeModalImagesRow from "./ChallengeModalImagesRow.svelte";
    import {NUMBER_OF_ROWS, NUMBER_OF_COLS,} from "../../commons/consts"

    export let isHidden = false;

</script>

<div id="vcaptcha-content-container" class="vcaptcha-global-flex-center vcaptcha-global-w-100" style="visibility: {isHidden ? "hidden" : "visible"};">
    <div>
        {#each {length: NUMBER_OF_ROWS} as _, i}
        <ChallengeModalImagesRow rowIndex={i} colCount={NUMBER_OF_COLS}/>
        {/each}
    </div>
</div>
