export interface CreateTableUseCase {
    execute: (options: CreateTableOptions) => string;
}

export interface CreateTableOptions {
    base: number;
    limit?: number;
}



export class CreateTable implements CreateTableUseCase {

    constructor(
        /**
         * DI - Dependency Injection: In a real application, you might inject a repository or service here to handle data storage or business logic related to creating a multiplication table.
         */
    ) {}

    execute({ base, limit = 10 }: CreateTableOptions){
        // This method would contain the logic to create a multiplication table.
        let output = '';
        
        for (let i = 1; i <= limit; i++) {
            output += `${base} x ${i} = ${base * i}\n`;
        }
        return output;
    }
}