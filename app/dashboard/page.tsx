import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {getAdminData} from "@/lib/admin-auth";

export default async function DashboardPage(){
    const cookieStore = await cookies()
    const authToken = cookieStore.get("better-auth.session_data")
    if(!authToken){
        redirect("/login")
    }
    console.log("authtoken", authToken)

    const token = authToken?.value

    const response = await getAdminData(token)

    // Is user authorized
    if(response.role !== "admin"){
        redirect("/")
    }


    return(
        <h1>Welcome</h1>
    )
}
