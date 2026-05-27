import { Router } from "express";
import {
    insertarTarea,
    obtenerTareas,
    obtenerTareaPorId,
    cambiarEstado,
    eliminarTarea,
    filtrarPorEstado,
} from "../controllers/TareaController";

const router = Router();

// CREATE
router.post("/", insertarTarea);

// READ ALL
router.get("/", obtenerTareas);

// FILTER (debe ir antes de /:id para evitar conflicto)
router.get("/filtrar/:estado", filtrarPorEstado);

// READ ONE
router.get("/:id", obtenerTareaPorId);

// UPDATE
router.patch("/:id/estado", cambiarEstado);

// DELETE
router.delete("/:id", eliminarTarea);

export default router;