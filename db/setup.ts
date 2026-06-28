import { createClient } from "@libsql/client";

const client = createClient({
  url: process.env.DATABASE_URL || "",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function setup() {
  console.log("Creating tables...");

  await client.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unionId TEXT NOT NULL UNIQUE,
      name TEXT,
      email TEXT,
      avatar TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      createdAt INTEGER NOT NULL DEFAULT (unixepoch()),
      updatedAt INTEGER NOT NULL DEFAULT (unixepoch()),
      lastSignInAt INTEGER NOT NULL DEFAULT (unixepoch())
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS communities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      group_id TEXT NOT NULL UNIQUE,
      display_name TEXT,
      note TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL DEFAULT (unixepoch()),
      updated_at INTEGER NOT NULL DEFAULT (unixepoch())
    )
  `);

  console.log("Tables created!");

  // Check if communities table is empty
  const result = await client.execute("SELECT COUNT(*) as count FROM communities");
  const count = result.rows[0]?.count as number;

  if (count === 0) {
    console.log("Seeding communities...");
    const rawCommunities = [
      "462149708","389031214","797945933","558311422","758526109",
      "225214201","919936360","33385097","991957893","375396864",
      "759612427","958258709","440309290","951132121","684452348",
      "608078232","906143829","929403356","748606892","273725271",
      "799088802","951901455","293156246","536146406","791673495",
      "447530326","886096071","152380645","806250999","909002571",
      "508820143","155434297","727381457","1143088476","1108369792",
      "945451547","793929027","818780071","893011542","517912748",
      "769376138","483265449","862340062","799830009","791361597",
      "750223296","924965256","808465988","811076786","827976658",
      "570200116","162818530","1020252035","533117454","960452894",
      "972735002","849002357","777818218","762838836","794832775",
      "821355745","794887920","929898949","975266053","907924469",
      "1025475883","843021348","157456256","865515350","594223722",
      "904088688"
    ];

    for (let i = 0; i < rawCommunities.length; i++) {
      await client.execute({
        sql: "INSERT INTO communities (group_id, sort_order) VALUES (?, ?)",
        args: [rawCommunities[i], i + 1],
      });
    }
    console.log(`Inserted ${rawCommunities.length} communities`);
  } else {
    console.log(`Communities table already has ${count} rows, skipping seed`);
  }

  console.log("Done!");
}

setup()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Error:", err);
    process.exit(1);
  });
