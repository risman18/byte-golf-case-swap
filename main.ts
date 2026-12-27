import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [name] = readdirSync('/input');
const data = readFileSync('/input/' + name);
for (let i = 0; i < data.length; i += 1) {
    if ((data[i] | 32) > 96 && (data[i] | 32) < 123) data[i] ^= 32;
}
writeFileSync('/output/' + name.slice(0, -3) + '.out', data);
