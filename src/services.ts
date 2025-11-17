import { imageData, imagesSelectStatus, imageCount, sessionId, status, warningMessage, infoMessage } from './store';
import ChallengeStatus from "./commons/enums/challengeStatus"

let localSelectStatus = {image1: [], image2: [],},
  localImageCount = 0,
  localSessionId = "";

const SERVER_PREFIX = `https://aiclub.uit.edu.vn`;

function postJSON(path: string, jsonData: any) {
    const fullPath = SERVER_PREFIX + path;
    return fetch(fullPath, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(jsonData)
    }).then((resp) => resp.json())
}

function fetchImageData(path, session_id: string, image: number, method: string = "GET",){
    let f;
    const fullPath = SERVER_PREFIX + path;
    if (method !== "GET") {
        f = fetch(fullPath, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                session_id, image
            })})
    } else {
        f = fetch(`${fullPath}?session_id=${session_id}&image=${image}`);
    }
    return f.then((resp) => resp.arrayBuffer())
    .then((data) => {
      var binary = "";
      var bytes = new Uint8Array(data);
      var len = bytes.byteLength;
      for (var i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return "data:image/png;base64," + window.btoa(binary);
    })
}

function resetImageSelectStatus(){
    imagesSelectStatus.set({
        image1: [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
        image2: [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false],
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
                warningMessage.set("");
                infoMessage.set("");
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
            warningMessage.set("Không thể xác thực vì đã có lỗi.");
            return false;
        }
        if (resp.success) {
            document.cookie = `vcaptcha_session_id=${localSessionId}`;
            status.set(ChallengeStatus.Succeed);
            warningMessage.set("");
            infoMessage.set("Cảm ơn bạn. Câu trả lời đã được ghi nhận");
            return true;
        }
        status.set(ChallengeStatus.Failed);
        return false;
    }
}

export default new Services();