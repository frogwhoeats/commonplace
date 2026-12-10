// repositories files contains db queries.

import pool from "@lib/db"

export async function findUserByEmail(email: string) {
	const result = await pool.query(
		`SELECT * FROM Users WHERE email = $1`, [email]
	)

	return result.rows[0];
}
