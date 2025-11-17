<script lang="ts">
    import ChallengeSolvingModal from "./views/ChallengeModal.svelte";
    import OuterDisplayBox from "./views/OuterDisplayBox.svelte";
    import services from "./services";
    import {isOnDragSelection} from "./store"
    let isShowingChallenge: boolean = false;
    
    services.postCreateCaptcha().then(() => services.getNextImageData());
    
    document.addEventListener("click", function(event: PointerEvent) {
        for (let ele of event.composedPath()) {
            if (ele.id === "vcaptcha-main-challenge-container") return;
        }
        isShowingChallenge = false;
    });

    function showChallengeModal() {
        isShowingChallenge = true
    }

    function removeDragSelect() {
        $isOnDragSelection = false
    }

    document.addEventListener('mouseup', removeDragSelect)
    document.addEventListener('touchend', removeDragSelect)
</script>

<div style="color: white; font-family: Arial !important; width: auto;">
    <div style="border: 1px solid #D3D3D3; border-radius: 2px; display: flex; justify-content: center; position: relative;
    width: 100%; max-width: 292px; min-width:252px; height: 76px; overflow: visible; filter: drop-shadow(0px 0px 4px #00000021); background-color: #F9F9F9;">
        <OuterDisplayBox on:showChallenge={showChallengeModal}/>
        <a style="font-size: 12px; font-weight: bold; color:#498FE2; display:flex;
                position: absolute; top: 54px; right: 8px;"
                type="button"
                href="https://votruongan.github.io/vCaptcha-end-user-info">
                vCAPTCHA
                <svg width="12" height="12" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 9.375C7.41625 9.375 9.375 7.41625 9.375 5C9.375 2.58375 7.41625 0.625 5 0.625C2.58375 0.625 0.625 2.58375 0.625 5C0.625 7.41625 2.58375 9.375 5 9.375Z" fill="#498FE2"/>
                    <path d="M4.58333 4.58301H5.41666V6.87467H4.58333V4.58301Z" fill="white"/>
                    <path d="M5.00001 3.95866C5.28765 3.95866 5.52084 3.72547 5.52084 3.43783C5.52084 3.15018 5.28765 2.91699 5.00001 2.91699C4.71236 2.91699 4.47917 3.15018 4.47917 3.43783C4.47917 3.72547 4.71236 3.95866 5.00001 3.95866Z" fill="white"/>
                    </svg>
        </a>
    </div>
    {#if isShowingChallenge}
    <ChallengeSolvingModal isShowingChallenge={isShowingChallenge} on:closeChallenge={() => isShowingChallenge = false}/>
    {/if}
</div>
