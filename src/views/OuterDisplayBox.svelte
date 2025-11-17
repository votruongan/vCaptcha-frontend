<script lang="ts">
	import { createEventDispatcher } from 'svelte';
    import ChallengeStatus from "../commons/enums/challengeStatus"
    import LoadingAnimation from "../components/commons/LoadingAnimation.svelte"
    import { imageData, status, challengeAnchor } from '../store';
    import services from '../services';
	import { blur } from 'svelte/transition';

	const dispatch = createEventDispatcher();

    function handleShowChallenge() {
        if ($status == ChallengeStatus.Failed) {
            services.postCreateCaptcha().then(() => services.getNextImageData());
        }
        dispatch("showChallenge");
    }

    let anchor, anchorRect;

    function updateAnchor() {
        anchorRect = anchor.getBoundingClientRect();
        $challengeAnchor.top = anchorRect.top;
        $challengeAnchor.left = anchorRect.left;
    }

    $: if (anchor) {
        updateAnchor();
    }
    window.addEventListener('DOMContentLoaded', (event) => {
        updateAnchor();
    });

    window.addEventListener('load', (event) => {
        updateAnchor();
    });
</script>

<div style="height: 100%; display: flex; align-items: center;
            color: darkslategray;">
    <span style="margin-right:1rem; width:32px; height:32px" bind:this={anchor}>
        {#if $status === ChallengeStatus.Loading}
        <div style="position: absolute;" transition:blur>
            <LoadingAnimation/>
        </div>
        {:else if $status === ChallengeStatus.Succeed}
        <div style="position: absolute;" transition:blur>
            <svg fill="green" width="32" height="32" viewBox="0 0 16 16">
                <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"/>
            </svg>
        </div>
        {:else}
        <div transition:blur
            style="width: 32px; height: 32px;
            border: 2px solid #C1C1C1; border-radius: 3px;
            background-color: white; position: absolute;"
            on:click|stopPropagation={handleShowChallenge}/>
        {/if}
    </span>
    <span style="color: #555555; font-size: 15px">Tôi không phải người máy</span>
</div>
