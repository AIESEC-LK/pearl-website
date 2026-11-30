// The parts of Node's built-in SQLite module this project uses.
// Remove this file after upgrading @types/node to version 24.
declare module "node:sqlite" {
  type SQLValue = null | number | bigint | string | Uint8Array;

  export class StatementSync {
    run(...params: SQLValue[]): { changes: number | bigint; lastInsertRowid: number | bigint };
    get(...params: SQLValue[]): unknown;
    all(...params: SQLValue[]): unknown[];
  }

  export class DatabaseSync {
    constructor(path: string);
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    close(): void;
  }
}
