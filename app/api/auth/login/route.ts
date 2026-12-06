import { NextRequest,NextResponse } from "next/server";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {cookies} from 'next/headers'
import { success } from "zod";

const user={
    id:1,
    name:"Admin",
    email:"admin@gmail.com",
    password:"$2b$10$u1mTprpXh5xZDTPHQ2rRBO8OR3DYYgw/XC4lB9zScaC4vnQ4JFP42" //SriLanka@123
}

export async function POST(req:NextRequest){
    try{
        const body = await req.json()

         const { email, password } = body;

        if(email.toLowerCase()!== user.email){
            return NextResponse.json(
                {
                    success:false,
                    message:'Invalid email or password!'
                },
                {status:401}
            )
        }

        const isPasswordValid=await bcrypt.compare(password,user.password)

        if(!isPasswordValid){
            return NextResponse.json(
                {
                    success:false,
                    message:'Invalid email or password!'
                },
                {status:401}
            )
        }

        const secret = process.env.JWT_SECRET
        
        if(!secret){
            throw new Error("JWT secret is not configured")
        }

         const token = jwt.sign(
            {
                userId: user.id,
                email: user.email,
                name:user.name
            },
            secret,
            {
                expiresIn: "1h",
                issuer: "sri-lanka-travel-app",
                audience: "sri-lanka-travel-users",
            }
        );

        const cookieStore = await cookies();

        cookieStore.set("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60,
        });

        return NextResponse.json({
            success: true,
            message: "Login successful",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        });

    }catch(err){
        return NextResponse.json(err,{status:500})
    }
}