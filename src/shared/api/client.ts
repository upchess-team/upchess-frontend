import createClient from "openapi-fetch";
import type { paths } from "./schema";

/** 명세에 포함된 /api 경로를 기준으로 백엔드를 호출한다. */
export const api = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_ORIGIN ?? "http://localhost:3001",
  credentials: "include",
});
