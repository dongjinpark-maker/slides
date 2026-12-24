// 손가락으로 쓰는 기기에서는 자료를 받지 않고 안내만 나오는지 본다
// FLAGS='--blink-settings=primaryPointerType=2,availablePointerTypes=2' CDP=9721 PAGE=index.html JS=test/phone.js node test/win.mjs work/play/phone '' 500 900 auto
await sl(5000); const ws = new WebSocket(await (await fetch('/__cdp')).text()); await new Promise((r) => (ws.onopen = r)); const r = await new Promise((ok) => { ws.onmessage = (e) => ok(JSON.parse(e.data).result); ws.send(JSON.stringify({ id: 1, method: 'Page.captureScreenshot', params: { format: 'jpeg', quality: 80 } })); });
await post({ scene: 'phone', png: 'x,' + r.data }); await post({ 제목: document.querySelector('#lt').textContent, 안내: document.querySelector('#ln').textContent, 받은자료: performance.getEntriesByType('resource').filter((e) => /\.(bin|ktx2|mp3)/.test(e.name)).length });
