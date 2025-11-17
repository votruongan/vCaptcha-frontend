<script lang="ts">
    import { prevent_default } from 'svelte/internal';
    import { imageData, imageCount, imagesSelectStatus, isOnDragSelection, isTouchDevice } from '../../store';

    export let rowIndex = 0;
    export let colIndex = 0;
    export let colCount = 4;


    let imageWidth = 380, imageHeight = 380, imageName = "image1";
    
    imageCount.subscribe((value) => {
        if (value == 0) imageName = "image1";
        imageName = `image${value}`;
    })
    $: imgIndex = rowIndex * colCount + colIndex;
    $: isSelected = $imagesSelectStatus[imageName] ? $imagesSelectStatus[imageName][imgIndex] : false;

    function handleSelect() {
        $imagesSelectStatus[imageName][imgIndex] = !isSelected;
    }

    function handleMouseEnter(){
        if (isTouchDevice) return;
        if ($isOnDragSelection)
            handleSelect();
    }

    function triggerDragSelect(initTouch = false){
        $isOnDragSelection = true;
        if (initTouch)
            handleSelect();
    }
    function removeDragSelect(){
        $isOnDragSelection = false;
    }
    function handleTouchMove(event: TouchEvent) {
        event.preventDefault();
        const target = document.elementFromPoint(event.touches[0].pageX, event.touches[0].pageY).parentElement.parentElement;
        const name = target.getAttribute("v-image-name");
        const idx = target.getAttribute("v-image-index");
        if (!name || !idx) return;
        $imagesSelectStatus[name][idx] = true;
    }

</script>
<div class="vcaptcha-global-flex-center" style="width: 95px; height: 95px; margin: 1px;"
    v-image-index="{imgIndex}" v-image-name="{imageName}"
    on:touchmove={handleTouchMove} on:touchstart={() => triggerDragSelect(false)}
    on:mouseenter={handleMouseEnter} on:mousedown={() => triggerDragSelect(true)}>
    {#if isSelected}
    <svg xmlns="http://www.w3.org/2000/svg" style="position: absolute; z-index: 10000;" width="28" height="28" fill="SlateBlue" viewBox="0 0 16 16">
        <rect x="4" y="4" width="9" height="9" style="fill:rgb(255,255,255);" />
        <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.75.75 0 0 1 1.08-.022z"/>
    </svg>
    {/if}
    <div class="vcaptcha-image-container" class:selected="{isSelected}"
        style="width: {isSelected ? 76 : 95}px; height: {isSelected ? 76 : 95}px;
        overflow: hidden;
        user-select: none;-webkit-touch-callout: none; -webkit-user-select: none; -khtml-user-select: none; -moz-user-select: none; -ms-user-select: none;
        transition: width 0.3s, height 0.3s;"
    >
        <img class="vcaptcha-image"
            src="{$imageData}"
            draggable="false"
            alt={`image-${rowIndex}-${colIndex}`}
            style="position: relative; max-width: none; min-width: none; max-height: none; min-height: none;
                    transition: width 0.3s, height 0.3s;
                    top: { -rowIndex * 100}%; left: { -colIndex * 100}%;
                    width: {isSelected ? 304 : imageWidth}px; height:auto;"
        />
    </div>
</div>
