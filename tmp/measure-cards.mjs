const port = 9223;
async function getTarget() {
  const res = await fetch(`http://localhost:${port}/json`);
  const targets = await res.json();
  return targets.find((t) => t.type === "page");
}
const target = await getTarget();
const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
function send(method, params = {}) {
  return new Promise((resolve) => {
    const msgId = ++id;
    pending.set(msgId, resolve);
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });
}
await new Promise((r) => (ws.onopen = r));

const expr = `(() => {
  const heading = [...document.querySelectorAll('h2')].find((h) => h.textContent.trim() === 'Get Involved');
  if (!heading) return 'SECTION NOT FOUND';
  const cards = [...heading.parentElement.querySelectorAll('div')].filter((d) => d.className && d.className.includes('bg-white rounded-2xl') && d.className.includes('text-center'));
  const out = [];
  for (const card of cards) {
    const r = card.getBoundingClientRect();
    const title = (card.querySelector('h3') || {}).textContent || '?';
    out.push(title + ': ' + Math.round(r.width) + 'w x ' + Math.round(r.height) + 'h');
  }
  return out.join('\\n');
})()`;

const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
console.log(r.result?.result?.value ?? JSON.stringify(r));
process.exit(0);
