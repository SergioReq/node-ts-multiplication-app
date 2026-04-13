
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv ))
    .option('b', {
        alias: 'base',
        type: 'number',
        demandOption: true,
        describe: 'Es la base de la tabla de multiplicar'
    })
    .option('l', {
        alias: 'limit',
        type: 'number',
        default: 10,
        describe: 'Es el limite de la tabla de multiplicar'
    })
    .option('s', {
        alias: 'show',
        type: 'boolean',
        default: false,
        describe: 'Muestra la tabla de multiplicar en la consola'
    })
    .option('n', {
        alias: 'name',
        type: 'string', 
        default: `multiplication-table-${ Date.now() }.txt`,
        describe: 'Nombre del archivo de salida'
    })
    .option('d', {
        alias: 'destination',
        type: 'string',
        default: 'outputs',
        describe: 'Carpeta de destino para el archivo de salida'
    })
    .check((argv, options) => {
        // console.log(options);
        if (isNaN(argv.b)) {
            throw new Error('La base debe ser un número');
        }
        if (argv.l < 1) {
            throw new Error('La base debe ser un número positivo');
        }
        return true;
    })
  .parseSync()
