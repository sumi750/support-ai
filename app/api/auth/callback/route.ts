import { scalekit } from "@/lib/scalekit";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    const url = new URL(req.url)

    const code = url.searchParams.get("code")

    if(!code){
        return NextResponse.json({message : "Code is not found ", url : req.url}, {status : 400})
    }

    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`
    const session = await scalekit.authenticateWithCode(code, redirectUri)

    console.log(session);

    const response = NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}`)

    response.cookies.set("access_token",  session.accessToken, {
        httpOnly : true,
        maxAge : 24*60*60*1000,
        secure:false,
        path : "/"
    })

   

    return response

}