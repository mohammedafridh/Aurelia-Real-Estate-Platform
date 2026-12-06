import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt, { JwtPayload } from 'jsonwebtoken'

interface AuthTokenPayload extends JwtPayload {
    userId: number,
    email: string,
    name:string
}

export async function GET(req: NextRequest) {
    try {
        const cookieStore = await cookies()
        const token = cookieStore.get("auth_token")?.value

        console.log('cookieStore', cookieStore)
        console.log('token', token)

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Not Authenticated"
                },
                { status: 401 }
            )
        }

        const secret = process.env.JWT_SECRET

        if (!secret) {
            throw new Error("JWT secret is not configured!")
        }

        const decoded = jwt.verify(token, secret, {
            issuer: "sri-lanka-travel-app",
            audience: "sri-lanka-travel-users",
        })

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "number" ||
            typeof decoded.email !== "string"
        ) {
            const response = NextResponse.json(
                {
                    success: false,
                    message: "Invalid token",
                },
                { status: 401 }
            );

            response.cookies.set("auth_token", "", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 0,
            });

            return response;
        }

        const user = decoded as AuthTokenPayload;

        return NextResponse.json({
            success: true,
            user: {
                id: user.userId,
                email: user.email,
                name: user.name,
            },
        });


    } catch (err) {
         const response = NextResponse.json(
            {
                success: false,
                message: "Session expired or invalid",
            },
            { status: 401 }
        );

        response.cookies.set("auth_token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
        });

        return response;
    }
}