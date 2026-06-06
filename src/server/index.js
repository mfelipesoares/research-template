import express from 'express';
import path from 'path';
import https from 'https';
import fs from 'fs';

const app = express();
const isProd = process.env.NODE_ENV === 'production';
const targetFolder = isProd ? './build' : './src';

const staticPath = path.resolve(process.cwd(), targetFolder);
const keyPath = path.resolve(process.cwd(), './src/server/keys/key.pem');
const certPath = path.resolve(process.cwd(), './src/server/keys/cert.pem');

const options = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath)
};

app.use('/', express.static(staticPath));

https.createServer(options, app).listen(8443, () => {
    console.log(`✅ HTTPS server running on https://localhost:8443`);
    console.log(`📂 Environment: ${isProd ? 'Production' : 'Development'}`);
    console.log(`📁 Serving the pasta: ${targetFolder}`);
});