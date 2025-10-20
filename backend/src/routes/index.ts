import { Router } from 'express';
import { router as agentsRouter } from './routes.agents';
import { router as slackRouter } from './routes.slack';
import { router as configRouter } from './routes.config';
import { router as docsRouter } from './routes.docs';
import { router as streamsRouter } from './routes.streams';
import { router as portalRouter } from './routes.portal';

export const router = Router();

router.use('/agents', agentsRouter);
router.use('/slack', slackRouter);
router.use('/config', configRouter);
router.use('/docs', docsRouter);
router.use('/streams', streamsRouter);
router.use('/portal', portalRouter);


