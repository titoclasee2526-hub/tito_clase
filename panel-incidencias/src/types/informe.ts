
export type CategoriaIncidencia = "red" | "hardware" | "software" | "seguridad";
export type SeveridadIncidencia = "baja" | "media" | "alta";

export interface IncidenciaIT {
    id:number;
    titulo:string;
    categoria: CategoriaIncidencia;
    severidad: SeveridadIncidencia;
    resuelta: boolean;
    horasInvertidas: number;
    costeEstimado: number;
}

export interface FiltrosINforme {
    categoria: "todas" | CategoriaIncidencia;
    soloPendientes: boolean;
    busqueda:string;
}
