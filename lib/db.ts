import { Pool, type QueryResult, type QueryResultRow } from "pg";

const mockPool = {
  query: async <T extends QueryResultRow = QueryResultRow>() =>
    ({ rows: [], rowCount: 0 } as unknown as QueryResult<T>),
  connect: async () => ({
    query: async <T extends QueryResultRow = QueryResultRow>() =>
      ({ rows: [], rowCount: 0 } as unknown as QueryResult<T>),
    release: () => {},
  }),
} as unknown as Pool;

const globalForDb = globalThis as unknown as { kodarosPool?: Pool };

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getPool(): Pool {
  if (!process.env.DATABASE_URL) {
    return mockPool;
  }
  if (!globalForDb.kodarosPool) {
    try {
      globalForDb.kodarosPool = new Pool({
        connectionString: process.env.DATABASE_URL,
        max: 3,
        idleTimeoutMillis: 30_000,
      });
    } catch {
      console.warn("Database connection failed, using mock pool");
      globalForDb.kodarosPool = mockPool;
    }
  }
  return globalForDb.kodarosPool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, values);
}
