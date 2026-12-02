// Cutest Kitten Picture Showdown — entry program.
// Writes the kitten picture shipped with this repository to the output
// directory as entry.png, exactly as the bounty harness expects. The
// picture is a warm golden-hour portrait: one tabby kitten, huge eyes
// on the camera, a paw raised to a drifting white feather.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const here = import.meta.dirname;
const picturePath = join(here, "assets", "kitten.jpg");

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const picture = readFileSync(picturePath);
if (picture.length === 0) {
  throw new Error("kitten picture is empty");
}
writeFileSync(join(outputDir, "entry.png"), picture);

process.exit(0);
