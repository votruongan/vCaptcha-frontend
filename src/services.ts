import { imageData, imagesSelectStatus, imageCount, sessionId, status, warningMessage, symbolHolder } from './store';
import ChallengeStatus from "./commons/enums/challengeStatus"
import {postJSON, fetchImageData, resetResultArray} from "./commons/helpers/serviceHelpers"

let localSelectStatus = {image1: [], image2: [],},
  localImageCount = 0,
  localSessionId = "";

function resetImageSelectStatus(){
    imagesSelectStatus.set({
        image1: resetResultArray(),
        image2: resetResultArray(),
    })
}

imageCount.subscribe((value) => {
    localImageCount = value
})
imagesSelectStatus.subscribe((value) => {
    if (localImageCount == 0) return;
    const localImageName = `image${localImageCount}`;
    localSelectStatus[localImageName] = [];
    value[localImageName].forEach((val, ind) =>  val && localSelectStatus[localImageName].push(ind + 1));
})
sessionId.subscribe((value) => {
    //@ts-ignore
    if(window.vCaptcha && value)
    //@ts-ignore
        window.vCaptcha.sessionId = value;
    document.cookie = `vcaptcha_session_id=${value}`;
    localSessionId = value;
});

class Services {
    postCreateCaptcha = async () => {
        status.set(ChallengeStatus.Empty);
        resetImageSelectStatus();
        imageCount.set(0);
        sessionId.set("");
        const resp = await postJSON("/captcha/demo/create_captcha", {
            secret: "captcha_secret",
            hostname: "recaptcha.com",
        });
        if (resp.code == 1000){
            sessionId.set(resp.session_id);
            return;
        }
        status.set(ChallengeStatus.Failed);
        return;
    }
    
    getRenewedImageData = async () => {
        status.set(ChallengeStatus.Loading);
        imageData.set("");
        const data = await fetchImageData(`/captcha/demo/renew_captcha`, localSessionId, localImageCount, "POST");
        imageData.set(data);
        window.setTimeout(() => {
            status.set(ChallengeStatus.Loaded)
            if (localImageCount == 2){
                status.set(ChallengeStatus.LastChallenge);
            }
        }, 300);
    }

    getNextImageData = async () => {
        status.set(ChallengeStatus.Loading);
        imageCount.set(++localImageCount);
        resetImageSelectStatus();
        imageData.set("");
        const data = await fetchImageData(`/captcha/demo/get_captcha_image`, localSessionId, localImageCount);
        imageData.set(data);
        window.setTimeout(() => {
            status.set(ChallengeStatus.Loaded)
            if (localImageCount == 2){
                status.set(ChallengeStatus.LastChallenge);
            }
        }, 300);
    }

    postClientChallengeAnswer = async () : Promise<boolean> => {
        status.set(ChallengeStatus.Loading);
        let resp;
        try {
            resp = await postJSON("/captcha/demo/verify_captcha", {
                secret: "captcha_secret",
                session_id: localSessionId,
                client_response: localSelectStatus,
              });
        } catch (e) {
            warningMessage.set("Không thể xác thực, hãy thử lại");
            return false;
        }
        if (resp.success) {
            status.set(ChallengeStatus.Succeed);
            warningMessage.set("");
            //@ts-ignore
            window.vCaptcha[symbolHolder.isVerified] = true;
            //@ts-ignore
            if (window.vCaptcha[symbolHolder.succeedCallback]) window.vCaptcha[symbolHolder.succeedCallback]();
            return true;
        }
        status.set(ChallengeStatus.Failed);
        warningMessage.set("Vui lòng thử lại");
        return false;
    }
}

export default new Services();