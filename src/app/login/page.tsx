import type { Metadata } from "next"; import { AuthPage } from "@/components/auth-form";
export const metadata:Metadata={title:"Masuk"}; export default function Page(){return <AuthPage mode="login"/>}
