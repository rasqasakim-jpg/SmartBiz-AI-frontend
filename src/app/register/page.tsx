import type { Metadata } from "next"; import { AuthPage } from "@/components/auth-form";
export const metadata:Metadata={title:"Daftar"}; export default function Page(){return <AuthPage mode="register"/>}
