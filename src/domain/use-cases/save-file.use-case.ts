import fs from 'fs';

export interface SaveFileUseCase {
    execute: (options: SaveFileOptions) => boolean;
}

export interface SaveFileOptions {
    fileContent : string;
    fileDestination?: string;
    fileName?   : string;
}


export class SaveFile implements SaveFileUseCase {

    constructor(
        /**
         *  repository: StorageRepository
         */
    ) {}

    execute({ 
        fileContent,
        fileDestination = `outputs/${Date.now()}`,
        fileName = 'multiplication-table.txt'
     }: SaveFileOptions): boolean {

        try {
              
        fs.mkdirSync(fileDestination, { recursive: true });
        fs.writeFileSync(`${fileDestination}/${fileName}`, fileContent);
        console.log(`Archivo ${fileName} creado!`);
        return true;

        } catch (error) {
            console.error('Error al guardar el archivo:', error);
            return false;
        }
    }
}   