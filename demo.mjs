import { parseHealedJson } from "@dmu9938-cmyk/json-heal";

const chunks = [
  '{"summary": "Deploying',
  '{"summary": "Deploying v0.1.0", "tasks": ["Tests", "Release',
  '{"summary": "Deploying v0.1.0", "tasks": ["Tests", "Release"], "ready": tru',
  '{"summary": "Deploying v0.1.0", "tasks": ["Tests", "Release"], "ready": true}'
];

for (const [idx, chunk] of chunks.entries()) {
  const state = parseHealedJson(chunk);
  console.log(`Chunk ${idx + 1}:`, state);
}
