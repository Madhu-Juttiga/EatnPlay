import { readdir } from "node:fs/promises";
import path from "node:path";

export async function getFrameManifest() {
  const framesDirectory = path.join(process.cwd(), "public", "frames");
  const entries = await readdir(framesDirectory, { withFileTypes: true });

  const candidates = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => /\.(png|jpe?g|webp)$/i.test(name));

  const groups = new Map<
    string,
    {
      number: number;
      name: string;
    }[]
  >();

  for (const name of candidates) {
    const match = name.match(/^(.*?)(\d+)(\.[^.]+)$/);

    if (!match) {
      continue;
    }

    const [, prefix, digits, extension] = match;
    const key = `${prefix}|${extension.toLowerCase()}`;
    const collection = groups.get(key) ?? [];

    collection.push({
      number: Number(digits),
      name
    });
    groups.set(key, collection);
  }

  const dominantGroup = [...groups.values()]
    .sort((left, right) => right.length - left.length)[0]
    ?.sort((left, right) => left.number - right.number);

  const framePaths = dominantGroup?.map((frame) => `/frames/${frame.name}`) ?? [];

  return framePaths;
}
