import { Router } from "express";
import {
  renderNoticiaForm,
  createNewNoticia,
  renderNoticias,
  revisarWebNoticias,
  revisarWebNovedades,
} from "../controllers/noticias.controller.js";

const router = Router();

// New Noticia
router.get("/noticias/add", renderNoticiaForm);

router.post("/noticias/new-noticia", createNewNoticia);

// Get All Noticias
router.get("/noticias", renderNoticias);

// Revisar Noticias / Novedades
router.get("/revisar/noticias", revisarWebNoticias);

// Revisar Noticias / Novedades
router.get("/revisar/novedades", revisarWebNovedades);

export default router;
