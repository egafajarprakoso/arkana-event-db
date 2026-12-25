import { NextResponse } from "next/server";
import { readSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function GET(){
 const session=await readSession(); if(!session)return NextResponse.json({message:"Unauthenticated"},{status:401});
 const rows=await prisma.company.findMany({where:{id:session.companyId},include:{branches:true},orderBy:{name:"asc"}});
 return NextResponse.json(rows);
}
