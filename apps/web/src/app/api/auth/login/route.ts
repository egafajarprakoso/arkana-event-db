import { NextRequest,NextResponse } from "next/server";
import * as bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession,setSessionCookie } from "@/lib/auth";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function POST(req:NextRequest) {
  try {
    const body=await req.json(); const email=String(body.email||"").trim().toLowerCase(); const password=String(body.password||"");
    if(!email||!password) return NextResponse.json({message:"Email dan kata sandi wajib diisi"},{status:400});
    const user=await prisma.user.findUnique({where:{email},include:{company:true,branch:true,userRoles:{include:{role:{include:{permissions:{include:{permission:true}}}}}}}});
    if(!user||user.status!=="ACTIVE"||!(await bcrypt.compare(password,user.passwordHash))) return NextResponse.json({message:"Email atau kata sandi tidak valid"},{status:401});
    const permissions=[...new Set(user.userRoles.flatMap(ur=>ur.role.permissions.map(rp=>rp.permission.code)))];
    const roles=user.userRoles.map(ur=>ur.role.code);
    const token=await createSession({sub:user.id,email:user.email,companyId:user.companyId,branchId:user.branchId,roles,permissions});
    await setSessionCookie(token);
    await prisma.user.update({where:{id:user.id},data:{lastLoginAt:new Date()}});
    await prisma.auditLog.create({data:{userId:user.id,action:"LOGIN",entity:"User",entityId:user.id}});
    return NextResponse.json({accessToken:token,user:{id:user.id,name:user.name,email:user.email,company:user.company.name,branch:user.branch?.name??null,roles,permissions}});
  } catch(error) { console.error("Login error",error); return NextResponse.json({message:"Tidak dapat memproses login"},{status:500}); }
}
