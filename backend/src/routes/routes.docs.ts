import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import fs from 'node:fs';
import path from 'node:path';

export const router = Router();

const openapiPath = path.join(__dirname, '..', 'openapi.json');
const openapiJson = JSON.parse(fs.readFileSync(openapiPath, 'utf-8'));

router.use('/', swaggerUi.serve);
router.get('/', swaggerUi.setup(openapiJson));



