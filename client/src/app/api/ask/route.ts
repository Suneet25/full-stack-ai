import { NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5001";


export async function POST(req:Request){
    try {
        
        const body =await req.json();
        console.log("ASDAsd",body);

        const jsonResponse = await fetch(`${BACKEND_URL}/ask`,{
            method:"POST",
            headers:{
                "content-type":"application/json",
                
            },
            body:JSON.stringify(body)
        }) 
        const data = await jsonResponse.json();
        return NextResponse.json(data,{status:jsonResponse.status})
    } catch (error) {
         return NextResponse.json({message:"Some Error Occured"!,status:500})
    }
}