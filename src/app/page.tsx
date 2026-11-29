import { redirect } from "next/navigation";

/** 기존 홈 주소로 방문해도 클럽 랭킹을 볼 수 있게 한다. */
export default function HomePage() {
  redirect("/rankings");
}
