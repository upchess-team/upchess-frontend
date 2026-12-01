import { writeFile } from "node:fs/promises";
import openapiTS, { astToString } from "openapi-typescript";

const origin = process.env.NEXT_PUBLIC_API_ORIGIN ?? "http://localhost:3001";
const schema = await openapiTS(new URL("/api/docs-json", origin));
await writeFile(
  new URL("../src/shared/api/schema.d.ts", import.meta.url),
  astToString(schema),
);
