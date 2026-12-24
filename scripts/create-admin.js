require('dotenv').config();
const {PrismaClient}=require('@prisma/client');
const argon2=require('argon2');
(async()=>{const p=new PrismaClient();try{
 const email=(process.env.ADMIN_EMAIL||'').toLowerCase().trim(),password=process.env.ADMIN_PASSWORD||'';
 if(!email||!password||password.length<12)throw new Error('Configure ADMIN_EMAIL e ADMIN_PASSWORD (mínimo 12 caracteres) no .env.');
 const passwordHash=await argon2.hash(password,{type:argon2.argon2id,memoryCost:19456,timeCost:2,parallelism:1});
 const user=await p.adminUser.upsert({where:{email},update:{passwordHash},create:{email,passwordHash}});
 console.log('Administrador configurado:',user.email);
 }finally{await p.$disconnect();}})().catch(e=>{console.error(e.message);process.exit(1)});
