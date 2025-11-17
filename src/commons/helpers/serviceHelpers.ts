import {SERVER_PREFIX, NUMBER_OF_PIECES} from '../consts'

export function postJSON(path: string, jsonData: any) {
    const fullPath = SERVER_PREFIX + path;
    return fetch(fullPath, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(jsonData)
    }).then((resp) => resp.json())
}

export function fetchImageData(path, session_id: string, image: number, method: string = "GET",){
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

export function resetResultArray() {
    return Array(NUMBER_OF_PIECES).fill(false, 0, NUMBER_OF_PIECES - 1);
}