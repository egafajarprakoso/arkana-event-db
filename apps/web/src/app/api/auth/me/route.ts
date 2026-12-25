import { NextResponse } from "next/server";
import { readSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function GET(){
 const session=await readSession(); if(!session)return NextResponse.json({message:"Unauthenticated"},{status:401});
 const user=await prisma.user.findUnique({where:{id:session.sub},select:{id:true,name:true,email:true,company:{select:{id:true,name:true}},branch:{select:{id:true,name:true}},status:true}});
 if(!user||user.status!=="ACTIVE")return NextResponse.json({message:"Akun tidak aktif"},{status:401});
 return NextResponse.json({user,roles:session.roles,permissions:session.permissions});
}
