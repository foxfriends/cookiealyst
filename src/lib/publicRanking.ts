import { Borda } from "votes";
import type { Cookie, Database, Ranking } from "./Database";
import sql from "pg-sql2";

export async function getPublicRanking(database: Database, year: number): Promise<string[]> {
  const cookies = await database.many<Cookie>(
    sql.query`SELECT id FROM cookies WHERE year = ${sql.value(year)} ORDER BY ordering ASC`,
  );
  const allRankings = await database.many<{
    account_id: string;
    rankings: Pick<Ranking, "cookie_id" | "ranking">[];
  }>(
    sql.query`
      SELECT a.id AS account_id, jsonb_agg(r.*) AS rankings
        FROM accounts a
        JOIN LATERAL (
          SELECT cookie_id, ranking
            FROM rankings
            WHERE account_id = a.id
            AND year = ${sql.value(year)}
        ) r ON true
        GROUP BY a.id
    `,
  );

  const borda = new Borda({
    candidates: cookies.map((cookie) => cookie.id),
    ballots: allRankings.map(({ rankings }) => ({
      ranking: rankings
        .toSorted((a, b) => a.ranking - b.ranking)
        .map((ranking) => [ranking.cookie_id]),
      weight: 1,
    })),
  });

  return borda.ranking().flat();
}
