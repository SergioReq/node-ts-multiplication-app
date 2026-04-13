import fs from 'fs';
import { yarg } from './config/plugins/yargs.plugin.ts';

const { b: base, l: limit, s: show} = yarg;

let output = '';

const headerMessage = ` 
===============================
Tabla de multiplicar del ${base}
=============================== \n
`;

output += headerMessage;

for (let i = 1; i <= limit; i++) {
  output += `${base} x ${i} = ${base * i}\n`;
}

if (show) {
  console.log(output);
}

const outputPath = `outputs/${base}`;

fs.mkdirSync(outputPath, { recursive: true });
fs.writeFileSync(`${outputPath}/tabla-${ base }.txt`, output);

console.log(`Archivo tabla-${ base }.txt creado!`);