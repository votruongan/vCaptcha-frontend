<script lang="ts">
    import ChallengeSolvingModal from "./views/ChallengeModal.svelte";
    import services from "./services";
    import {isOnDragSelection} from "./store";
    
    services.postCreateCaptcha().then(() => services.getNextImageData());

    function removeDragSelect() {
        $isOnDragSelection = false
    }

    document.addEventListener('mouseup', removeDragSelect)
    document.addEventListener('touchend', removeDragSelect)
</script>

<div style="color: white; font-family: Arial !important; width: auto;">
    <ChallengeSolvingModal/>
</div>
