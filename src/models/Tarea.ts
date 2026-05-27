import { RowDataPacket } from "mysql2";

export type Estado = "pendiente" | "en_proceso" | "completado";

export interface Tarea extends RowDataPacket {
    id: number;
    titulo: string;
    descripcion: string;
    estado: Estado;
    creado_en: Date;
}
