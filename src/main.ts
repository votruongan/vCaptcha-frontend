//@ts-nocheck
import App from './App.svelte';
import {symbolHolder} from './store';

const defaultId = "vcaptcha-body"

//  SETTING UP VCAPTCHA OBJECT IN WINDOW
window.vCaptcha = {
    sessionId: "",
    [symbolHolder.isVerified]: false,
    isRendered: false,
    targetId: defaultId,
    get isVerified () { 
        return window.vCaptcha[verifySucceedSymbol] 
    },
    render: function (id?: string, succeedCallback?: Function) {
        this.renderred = true;
        if (id) this.targetId = id;
        this.app = new App({
            target: document.getElementById(this.targetId),
            props: {}
        });
        this[symbolHolder.succeedCallback] = succeedCallback;
    }
}

// let app = new App({
// 	target: document.getElementById(window.vCaptcha.targetId),
// 	props: {
// 	}
// });


//  ADD GLOBAL CSS STYLE FOR VCAPTCHA
const styles = `
.vcaptcha-global-flex-center {display: flex;justify-content: center;align-items: center;}
.vcaptcha-global-w-100 {width: 100%;}
.vcaptcha-global-my-0 {margin-bottom: 0px;margin-top: 0px;}
#vcaptcha-main-challenge-container svg:hovr {fill: #6ac !important;}
#vcaptcha-main-challenge-container svg:activ {fill: SlateBlue !important;}
.vcaptcha-button {height: 2.5rem;width: 32%;background-color: #498FE2;border: 0px;color: white;border-radius: 5px;float: right;}
.vcaptcha-button:hover {border: 1px solid SlateBlue;background-color: #abc;border: 0px;}
.vcaptcha-button:active {background-color: pink;}
.vcaptcha-icon-button svg:hover {fill: #abc;}
.vcaptcha-icon-button svg:active {fill: pink;}
.vcaptcha-button {font-size: 1.1rem;transition: background-color 0.3s, fill 0.3s;}`
.split("\n").splice(1).join("");

var styleSheet = document.createElement("style")
styleSheet.innerText = styles
document.head.appendChild(styleSheet)

// START RENDERING APPLICATION

window.vCaptcha.app = null;

window.addEventListener('load', function() {
    if (!window.vCaptcha.isRendered)
        window.vCaptcha.render();
})

export default window.vCaptcha.app;