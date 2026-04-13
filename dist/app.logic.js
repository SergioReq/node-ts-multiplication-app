import fs from 'fs';
console.log("Hola mundo!");
let output = '';
const base = 1;
const headerMessage = ` 
===============================
Tabla de multiplicar del ${base}
=============================== \n
`;
output += headerMessage;
for (let i = 1; i <= 10; i++) {
    output += `${base} x ${i} = ${base * i}\n`;
}
console.log(output);
const outputPath = `outputs/${base}`;
fs.mkdirSync(outputPath, { recursive: true });
fs.writeFileSync(`${outputPath}/tabla-${base}.txt`, output);
console.log(`Archivo tabla-${base}.txt creado!`);
//# sourceMappingURL=app.logic.js.map