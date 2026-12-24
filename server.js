require('dotenv').config();
const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const helmet = require('helmet');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const rateLimit = require('express-rate-limit');
const { PrismaClient } = require('@prisma/client');
const apiRoutes = require('./src/routes');
const { errorHandler, notFound } = require('./src/middlewares/errors');

const app = express();
const prisma = new PrismaClient();
app.locals.prisma = prisma;
const port = Number(process.env.PORT || 3000);
const production = process.env.NODE_ENV === 'production';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada.');
if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
  throw new Error('SESSION_SECRET deve ter pelo menos 32 caracteres.');
}
for (const dir of ['perfil','cursos','noticias','atividades','geral']) {
  fs.mkdirSync(path.join(__dirname, 'uploads', dir), { recursive: true });
}

app.disable('x-powered-by');
app.set('trust proxy', production ? 1 : false);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: {
  directives: { defaultSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'], imgSrc: ["'self'", 'data:'], scriptSrc: ["'self'"],
    connectSrc: ["'self'"], objectSrc: ["'none'"], upgradeInsecureRequests: production ? [] : null }
}}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));
app.use((req,res,next) => {
  if (production && req.method !== 'GET' && req.method !== 'HEAD' && req.get('origin') && req.get('origin') !== process.env.APP_URL) {
    return res.status(403).json({ error: 'Origem não permitida.' });
  }
  next();
});
const dbUrl = new URL(process.env.DATABASE_URL);
const sessionSsl = process.env.MYSQL_SSL_CA_PATH ? { ca:fs.readFileSync(process.env.MYSQL_SSL_CA_PATH), pfx:process.env.MYSQL_SSL_PFX_PATH?fs.readFileSync(process.env.MYSQL_SSL_PFX_PATH):undefined, passphrase:process.env.MYSQL_SSL_PFX_PASSWORD||undefined, rejectUnauthorized:true } : undefined;
const sessionStore = new MySQLStore({ host:dbUrl.hostname, port:Number(dbUrl.port||3306), user:decodeURIComponent(dbUrl.username), password:decodeURIComponent(dbUrl.password), database:dbUrl.pathname.replace(/^\//,''), ssl:sessionSsl, createDatabaseTable: true, clearExpired: true, checkExpirationInterval: 900000, expiration: 8*60*60*1000 });
app.use(session({ name:'lucelia.sid', secret:process.env.SESSION_SECRET, store:sessionStore,
  resave:false, saveUninitialized:false, rolling:true, cookie:{ httpOnly:true, secure:production, sameSite:'strict', maxAge:8*60*60*1000 }}));
app.use('/api/auth/login', rateLimit({ windowMs:15*60*1000, limit:8, standardHeaders:true, legacyHeaders:false }));
app.use('/api', apiRoutes);
app.use('/uploads', express.static(path.join(__dirname,'uploads'), { fallthrough:false, maxAge: production ? '7d' : 0 }));
app.use(express.static(path.join(__dirname,'public')));
app.get('/styles.css',(req,res)=>res.sendFile(path.join(__dirname,'styles.css')));
app.get('/script.js',(req,res)=>res.sendFile(path.join(__dirname,'script.js')));
app.get('/admin', (req,res)=>res.sendFile(path.join(__dirname,'public/admin/index.html')));
app.get(['/cursos/:slug','/noticias/:slug'], (req,res)=>res.sendFile(path.join(__dirname,'public/content.html')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'index.html')));
app.use(notFound);
app.use(errorHandler);

const server = app.listen(port, () => console.log(`Portal Lucélia ADR disponível na porta ${port}`));
async function shutdown(){ server.close(); await prisma.$disconnect(); process.exit(0); }
process.on('SIGTERM',shutdown); process.on('SIGINT',shutdown);
module.exports = app;
