import request from "supertest";
import app from "../app";

jest.mock("../config/database", () => ({
    __esModule: true,
    default: {
        execute: jest.fn(),
    },
}));

import pool from "../config/database";
const mockExecute = pool.execute as jest.Mock;

const tareaMock = {
    id: 1,
    titulo: "Tarea de prueba",
    descripcion: "Descripcion de prueba",
    estado: "pendiente",
    creado_en: new Date().toISOString(),
};

// CREATE — POST /tareas
describe("CREATE — POST /tareas", () => {
    test("201: inserta una tarea correctamente", async () => {
        mockExecute.mockResolvedValueOnce([{ insertId: 1, affectedRows: 1 }]);

        const res = await request(app).post("/tareas").send({
            titulo: "Tarea de prueba",
            descripcion: "Descripcion de prueba",
            estado: "pendiente",
        });

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty("mensaje", "Tarea insertada correctamente");
    });
});


describe("READ — GET /tareas", () => {
    test("200: retorna la lista de tareas", async () => {
        mockExecute.mockResolvedValueOnce([[tareaMock]]);

        const res = await request(app).get("/tareas");

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});


describe("UPDATE — PATCH /tareas/:id/estado", () => {
    test("200: actualiza el estado de una tarea", async () => {
        mockExecute.mockResolvedValueOnce([{ affectedRows: 1 }]);

        const res = await request(app)
            .patch("/tareas/1/estado")
            .send({ estado: "en_proceso" });

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("mensaje", "Tarea 1 actualizada a: en_proceso");
    });
});

// DELETE — DELETE /tareas/:id
describe("DELETE — DELETE /tareas/:id", () => {
    test("200: elimina una tarea correctamente", async () => {
        mockExecute.mockResolvedValueOnce([{ affectedRows: 1 }]);

        const res = await request(app).delete("/tareas/1");

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("mensaje", "Tarea 1 eliminada correctamente");
    });
});
