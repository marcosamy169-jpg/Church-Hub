import { Router, type IRouter } from "express";
import healthRouter from "./health";
import livestreamRouter from "./livestream";
import mediaRouter from "./media";
import readingsRouter from "./readings";
import synaxariumRouter from "./synaxarium";
import libraryRouter from "./library";
import eventsRouter from "./events";

const router: IRouter = Router();

router.use(healthRouter);
router.use(livestreamRouter);
router.use(mediaRouter);
router.use(readingsRouter);
router.use(synaxariumRouter);
router.use(libraryRouter);
router.use(eventsRouter);

export default router;
