import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";
import { SKILL_IDS } from "../lib/skills.ts";

const sourceDir = process.argv[2] ?? "skills-dist";
const token = process.env.BLOB_READ_WRITE_TOKEN;

if (!token) {
  console.error("BLOB_READ_WRITE_TOKEN is not set.");
  process.exit(1);
}

const files = (await readdir(sourceDir)).filter((name) => name.endsWith(".zip"));
if (files.length === 0) {
  console.error("No .zip files found in " + sourceDir + ".");
  process.exit(1);
}

const known = new Set(SKILL_IDS);
for (const file of files) {
  const id = path.basename(file, ".zip");
  if (!known.has(id)) {
    console.error("Skipping " + file + ": id is not in the catalog.");
    continue;
  }
  const body = await readFile(path.join(sourceDir, file));
  const blob = await put("private/skills/" + id + ".zip", body, {
    access: "private",
    token,
    allowOverwrite: true,
    contentType: "application/zip",
  });
  console.log("Uploaded " + blob.pathname);
}
