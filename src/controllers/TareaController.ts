import { Request, Response } from "express";
import pool from "../config/database";
import { Tarea, Estado } from "../models/Tarea";

// CREATE — POST /tareas
export const insertarTarea = async (req: Request, res: Response): Promise<void> => {
    const { titulo, descripcion, estado } = req.body as {
        titulo: string;
        descripcion: string;
        estado: string;
    };

    if (!titulo || !descripcion || !estado) {
        res.status(400).json({ mensaje: "Faltan campos requeridos: titulo, descripcion, estado" });
        return;
    }

    const estadosValidos: Estado[] = ["pendiente", "en_proceso", "completado"];
    if (!estadosValidos.includes(estado as Estado)) {
        res.status(400).json({
            mensaje: "Estado invalido",
            estadosPermitidos: estadosValidos,
        });
        return;
    }

    try {
        const [resultado]: any = await pool.execute(
            "INSERT INTO tareas (titulo, descripcion, estado) VALUES (?, ?, ?)",
            [titulo, descripcion, estado]
        );
        res.status(201).json({ mensaje: "Tarea insertada correctamente", id: resultado.insertId });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al insertar la tarea", error });
    }
};

// READ — GET /tareas
export const obtenerTareas = async (_req: Request, res: Response): Promise<void> => {
    try {
        const [tareas] = await pool.execute<Tarea[]>("SELECT * FROM tareas");
        res.status(200).json(tareas);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener las tareas", error });
    }
};

// READ ONE — GET /tareas/:id
export const obtenerTareaPorId = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params as { id: string };

    try {
        const [tareas] = await pool.execute<Tarea[]>(
            "SELECT * FROM tareas WHERE id = ?",
            [id]
        );

        if (tareas.length === 0) {
            res.status(404).json({ mensaje: `No se encontro la tarea con id ${id}` });
            return;
        }

        res.status(200).json(tareas[0]);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener la tarea", error });
    }
};

// UPDATE — PATCH /tareas/:id/estado
export const cambiarEstado = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params as { id: string };
    const { estado } = req.body as { estado: Estado };

    const estadosValidos: Estado[] = ["pendiente", "en_proceso", "completado"];

    if (!estadosValidos.includes(estado)) {
        res.status(400).json({
            mensaje: "Estado invalido",
            estadosPermitidos: estadosValidos,
        });
        return;
    }

    try {
        const [resultado]: any = await pool.execute(
            "UPDATE tareas SET estado = ? WHERE id = ?",
            [estado, id]
        );

        if (resultado.affectedRows === 0) {
            res.status(404).json({ mensaje: `No se encontro la tarea con id ${id}` });
            return;
        }

        res.status(200).json({ mensaje: `Tarea ${id} actualizada a: ${estado}` });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar el estado", error });
    }
};

// DELETE — DELETE /tareas/:id
export const eliminarTarea = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params as { id: string };

    try {
        const [resultado]: any = await pool.execute(
            "DELETE FROM tareas WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            res.status(404).json({ mensaje: `No se encontro la tarea con id ${id}` });
            return;
        }

        res.status(200).json({ mensaje: `Tarea ${id} eliminada correctamente` });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al eliminar la tarea", error });
    }
};

// FILTER — GET /tareas/filtrar/:estado
export const filtrarPorEstado = async (req: Request, res: Response): Promise<void> => {
    const { estado } = req.params as { estado: Estado };

    const estadosValidos: Estado[] = ["pendiente", "en_proceso", "completado"];

    if (!estadosValidos.includes(estado)) {
        res.status(400).json({
            mensaje: "Estado invalido",
            estadosPermitidos: estadosValidos,
        });
        return;
    }

    try {
        const [tareas] = await pool.execute<Tarea[]>(
            "SELECT * FROM tareas WHERE estado = ?",
            [estado]
        );
        res.status(200).json(tareas);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al filtrar las tareas", error });
    }
};