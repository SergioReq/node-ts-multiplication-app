import { CreateTable } from './create-table.use-case.ts';

describe('CreateTableUseCase', () => {

    test('should create a table with default values', () => {



        const createTable = new CreateTable();

        const table = createTable.execute({ base: 5 });
        const rows = table.split('\n');

        console.log(table);

        expect(createTable).toBeInstanceOf(CreateTable);
        expect(table).toContain('5 x 1 = 5');
        expect(table).toContain('5 x 10 = 50');
        expect(rows.length).toBe(11); // 10 rows + 1 empty line at the end
    });

});
