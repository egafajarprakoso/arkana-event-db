export async function api(path:string,_token?:string,init:RequestInit={}) {
 const response=await fetch(`/api${path}`,{...init,credentials:"same-origin",headers:{"Content-Type":"application/json",...init.headers}});
 const body=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(body.message||"Terjadi kesalahan pada server");
 return body;
}
