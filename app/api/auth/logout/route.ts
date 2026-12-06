import { NextRequest, NextResponse } from "next/server";
import { success } from "zod";

 export async function POST(req:NextRequest){
    try{
        const response = NextResponse.json(
            {
                success:true,
                message:"Logged out successfully!"
            }
        )

        response.cookies.set("auth_token","",{
            httpOnly:true,
             secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0
        })

        return response

    }catch(err){
        return NextResponse.json(
            {
                success:false,
                message:'Logout failed'
            },
            {status:500}
        )
    }
 }