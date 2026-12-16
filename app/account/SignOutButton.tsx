"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth/client";
export function SignOutButton(){const[busy,setBusy]=useState(false);const router=useRouter();async function signOut(){setBusy(true);try{await authClient.signOut();router.replace("/");router.refresh();}finally{setBusy(false);}}return <button className="signout-button" onClick={signOut} disabled={busy}><LogOut size={15}/>{busy?"Signing out…":"Sign out"}</button>;}