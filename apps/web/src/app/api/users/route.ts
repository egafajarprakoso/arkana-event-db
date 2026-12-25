import { NextResponse } from "next/server";
import { readSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function GET(){
 const session=await readSession(); if(!session)return NextResponse.json({message:"Unauthenticated"},{status:401});
 if(!session.permissions.includes("users.read")&&!session.roles.includes("SUPER_ADMIN")&&!session.roles.includes("ADMIN"))
  return NextResponse.json({message:"Tidak memiliki izin"},{status:403});
 const rows=await prisma.user.findMany({where:{companyId:session.companyId},select:{id:true,name:true,email:true,status:true,createdAt:true,branch:{select:{name:true}},userRoles:{include:{role:true}}},orderBy:{createdAt:"desc"}});
 return NextResponse.json(rows);
}
