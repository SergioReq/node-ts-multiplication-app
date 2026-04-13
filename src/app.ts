import { yarg } from './config/plugins/yargs.plugin.ts';
import { ServerApp } from './presentation/server-app.ts';

// console.log(process.argv);

// console.log(yarg.b);

// await Promise.resolve();

(async() => {
    await main();
    // console.log('App ejecutada');
})();

async function main(){
    // console.log('Main ejecutado'); 
     const { b:base, l:limit, s:showTable, n:fileName, d:fileDestination } = yarg;

    ServerApp.run({base, limit, showTable, fileName, fileDestination});
}