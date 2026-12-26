const fs = require('fs');
const inp = fs.existsSync('/input') ? fs.readdirSync('/input').filter(f=>f.endsWith('.in'))[0] : null;
const buf = inp ? fs.readFileSync('/input/'+inp) : fs.readFileSync(process.argv[2] || 0);
const out = Buffer.allocUnsafe(buf.length);
let o = 0;
let pendingSpace = false; // a collapsed space waiting for a non-space char on this line
let lineStart = true;
for (let i = 0; i < buf.length; i++) {
  const c = buf[i];
  if (c === 32 || c === 9) { // space or tab
    if (!lineStart) pendingSpace = true;
  } else if (c === 10) { // newline: drop pending (trailing trim)
    pendingSpace = false;
    lineStart = true;
    out[o++] = 10;
  } else {
    if (pendingSpace) { out[o++] = 32; pendingSpace = false; }
    lineStart = false;
    out[o++] = c;
  }
}
if (inp) { fs.mkdirSync('/output',{recursive:true}); fs.writeFileSync('/output/'+inp.slice(0,-3)+'.out', out.subarray(0,o)); } else process.stdout.write(out.subarray(0, o));
