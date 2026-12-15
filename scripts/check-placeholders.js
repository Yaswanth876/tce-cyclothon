async function checkPlaceholders() {
  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const data = join(__dirname, "../src/data");
  const config = await readFile(join(data, "eventConfig.ts"), "utf8");
  if (/^\s*isOfficialDetailsConfirmed:\s*false\b/m.test(config)) return;

  const marker = "TODO: UPDATE WITH OFFICIAL TCE DATA";
  for (const file of ["eventConfig.ts", "faqData.ts"]) {
    const source = await readFile(join(data, file), "utf8");
    source.split(/\r?\n/).forEach((line, index) => {
      if (line.includes(marker)) {
        console.error(`${file}:${index + 1} unresolved official data placeholder`);
        process.exitCode = 1;
      }
    });
  }
}

checkPlaceholders();
