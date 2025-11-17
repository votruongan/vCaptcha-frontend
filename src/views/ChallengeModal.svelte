<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { fade } from 'svelte/transition';
    import ChallengeStatus from "../commons/enums/challengeStatus"
    import services from "../services";
    import ChallengeModalContent from "../components/ChallengeModal/ChallengeModalContent.svelte";
    import {status, challengeAnchor, imagesSelectStatus, imageCount, warningMessage} from "../store"
    import type PositionModel from '../commons/models/positionModel';
    
    export let isShowingChallenge: boolean;

	const dispatch = createEventDispatcher();
    let imageName = "image1";
    
    imageCount.subscribe((value) => {
        if (value == 0) imageName = "image1";
        imageName = `image${value}`;
    })

    $: isSelectionEmpty = $imagesSelectStatus[imageName] ? $imagesSelectStatus[imageName].every((a) => !a) : true;

    function handleReload() {
        services.postCreateCaptcha().then(() => services.getNextImageData());
    }

    function handleNextChallenge() {
        services.getNextImageData();
    }

    function handleSkipImage() {
        services.getRenewedImageData();
    }

    async function handleSubmitVerify() {
        const result = await services.postClientChallengeAnswer();
        if (result){
            dispatch("closeChallenge"); 
        }
        else
            services.postCreateCaptcha().then(() => services.getNextImageData());
    }

    let lastState: boolean = false, modalPosition: PositionModel = {top: 0, left: 0,};
    $: if (isShowingChallenge != null) {
        if (isShowingChallenge !== lastState) {
            const anchorViewY = $challengeAnchor.top - window.pageYOffset;
            const anchorViewX = $challengeAnchor.left - window.pageXOffset;
            modalPosition.top = $challengeAnchor.top - (anchorViewY <= window.innerHeight/2 ? -32 : 408);
            modalPosition.left = $challengeAnchor.left - (anchorViewX <= window.innerWidth/2 ? -50 : 450);
            if (window.innerHeight - anchorViewY < 600)
                modalPosition.top = modalPosition.top - 110;

            if (window.innerWidth < 600)
                modalPosition.left = 8;

            lastState = isShowingChallenge;
        }
    }
</script>

<div transition:fade
    id="vcaptcha-main-challenge-container"
    style="top: { modalPosition.top}px; left: { modalPosition.left }px; z-index: 9999;
    width: 390px; background-color: white; position: absolute;
    border: 1px solid #D3D3D3; border-radius: 8px; box-shadow: 0px 0px 8px darkgrey;">
    <div style="border-radius: 8px 8px 0px 0px; align-items: center; 
                background-color: #303179; padding-top: 24px; padding-bottom: 24px;"
        class="vcaptcha-global-w-100">
        <div style="padding-left: 32px; padding-right: 32px;">
            <p class="vcaptcha-global-my-0" 
                style="font-size: 1.25rem; text-align: left; font-weight: bold">
                Chọn các ô chứa chữ hoặc số
            </p>
            <p class="vcaptcha-global-my-0" 
                style="font-size: 1.0rem; text-align: left; color: #ffffffaf;">
                Nếu không có, hãy nhấn nút "Bỏ qua"
            </p>
        </div>
    </div>
    <ChallengeModalContent isHidden={$status === ChallengeStatus.Loading}/>
    {#if $warningMessage !== ""}
    <div class="my-2 vcaptcha-global-w-100 vcaptcha-global-flex-center">
        <span style="color: orangered;font-size: 0.85rem;">{$warningMessage}</span>
    </div>
    {/if}
    <div style="justify-content: space-between; 
            padding: 16px"
        class="vcaptcha-global-flex-center" >
        <!-- RELOAD BUTTON -->
        <div class="vcaptcha-global-flex-center">
        <div class="vcaptcha-icon-button" title="Tải ảnh khác" on:click={handleReload}>
            <svg
                width="32"
                height="32"
                fill="#498FE2"
                viewBox="0 0 16 16"
            >
                <path
                    d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41zm-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9z"
                />
                <path
                    fill-rule="evenodd"
                    d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5.002 5.002 0 0 0 8 3zM3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9H3.1z"
                />
            </svg>
        </div>
        <div class="vcaptcha-icon-button"
            style="margin-left: 24px; margin-right: 24px;"
            title="Thông tin"
            on:click={() => window.open("https://votruongan.github.io/vCaptcha-end-user-info")}>
        <svg width="28" height="28" fill="#498FE2" viewBox="0 0 16 16">
            <path d="m9.708 6.075-3.024.379-.108.502.595.108c.387.093.464.232.38.619l-.975 4.577c-.255 1.183.14 1.74 1.067 1.74.72 0 1.554-.332 1.933-.789l.116-.549c-.263.232-.65.325-.905.325-.363 0-.494-.255-.402-.704l1.323-6.208Zm.091-2.755a1.32 1.32 0 1 1-2.64 0 1.32 1.32 0 0 1 2.64 0Z"/>
        </svg></div>
    </div>
        {#if isSelectionEmpty}
        <button on:click={handleSkipImage}
            title="Bỏ qua ảnh không có chữ, số"
            class="vcaptcha-button">Bỏ qua</button>
        {:else if $status != ChallengeStatus.LastChallenge}
        <button on:click={handleNextChallenge}
            title="Đã chọn xong các ô. Đến ảnh tiếp theo"
            class="vcaptcha-button">Tiếp tục</button>
        {:else}
        <button id="vcaptcha-footer-submit-button"
            title="Gửi câu trả lời để xác thực với hệ thống"
            on:click={handleSubmitVerify} class="vcaptcha-button">Kiểm tra</button>
        {/if}
    </div>
</div>
