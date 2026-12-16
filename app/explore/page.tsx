import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";
import AtlasExplorer from "./AtlasExplorer";

export const dynamic = "force-dynamic";

export default async function ExplorePage() {
  const { data } = await auth.getSession();
  if (!data?.user) redirect("/auth/sign-in?next=/explore");
  return <AtlasExplorer />;
}
