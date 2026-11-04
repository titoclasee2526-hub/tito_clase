

function PerfilEstudianteDGA() {
    const nombreCompleto: string = "Daniel Gonzalez Alonso";
    const apellido: string = "Gonzalez";
    const modulo: string = "Diseño de interfaces";

    const ultimoDigitosDNI: number = 638;

    const notaPractica1: number = 7.0 + ((ultimoDigitosDNI % 10) * 0.25);
    const notaPractica2: number = 9.0 + ((Math.floor(ultimoDigitosDNI / 10) % 10) * 0.15);
    const matriculado: boolean = true;
    const diaNacimiento : number = 24;
    //Calculo dinamico de la nota media
    const notaMedia: number = (notaPractica1 + notaPractica2) / 2;
    const mesNacimineto : number = 7;
    const maxFaltasPermitidas : number = 12;
    const faltasRealizad : number = Math.floor( mesNacimineto * 0.8);
    //Retornamos el marcado con agrupamientos en un Fragmento
    const faltasRestantes : number = maxFaltasPermitidas - faltasRealizad;
    const asistencia : boolean = faltasRestantes > 5;
    const importeBecaBase : number = (diaNacimiento * 40 + 300);
    const longitudApellidos: number = apellido.length;
    const plusApellido : number = longitudApellidos *25;
    
    const becaConcedida : boolean =notaMedia >=6;
    const codigoEstudiante: string = "DGA" + diaNacimiento + longitudApellidos.toString();

    
    return (

        <>
            <h2>Ficha Evolucion Personalizada</h2>
            <p><strong> Estudiante: </strong> {nombreCompleto}</p>
            <p><strong>Identificador (DNI/NIA):</strong>*** {ultimoDigitosDNI}</p>
            <p><strong>Modulo actual:</strong>{modulo}</p>ç


            <h3>Calificaciones Calculadas</h3>
            <ul>
                <li>Practica 1: {notaPractica1.toFixed(2)}</li>
                <li>Practica 2: {notaPractica2.toFixed(2)}</li>
                <li><strong> Nota media:</strong> {notaMedia.toFixed(2)}</li>
            </ul>
            {/* Evaluacion mediante expresion dinamicas*/}
            <p><strong>Estado de la matricula:</strong>{""}
                {matriculado ? "Activa" : "Inactiva"}
            </p>
            <p>Numero de faltas realizadas: {faltasRealizad}</p>
            <p>Numero de faltas restantes : {maxFaltasPermitidas - faltasRealizad}</p>
            <p>{asistencia ? "Asistencia correcta" : "Cuidado"}</p>

            <h3>Cálculo Individual de Beca ({codigoEstudiante})</h3>
            <p>Importe base de la beca: {importeBecaBase}</p>
            <p>El plus por longitud de apellido: {plusApellido} </p>
            <p>El importe total de la beca es : {importeBecaBase + plusApellido}</p>
            <p style={{ color:"green", fontWeight:"bold", fontSize:'16px' }}>Beca: {becaConcedida ? <p >Elegible para Beca: Concedidos {importeBecaBase + plusApellido}
                    € para el curso actual.</p> : <p style={{ color:"red", fontWeight:"bold" , fontSize:'16px'}}>Elegible para Beca: Solicitud Denegada No cumple requisitos de nota/asistencia</p>}
            </p>
            


            
        </>
    );
}
export default PerfilEstudianteDGA;
