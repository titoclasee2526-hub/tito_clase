package es.iescanarias.tito;
import java.util.concurrent.Semaphore;

public class ColaDeImpresion {
    
    private final Semaphore semaforo;

    public ColaDeImpresion() {
        this.semaforo = new Semaphore(1); // Inicializamos el semáforo con un solo permiso
    }
 
public void imprimeTrabajo(String impresora, String documento) {
        try {
            semaforo.acquire();                       // entrada a la sección crítica
            long duracion = (long) (Math.random() * 1000);
            System.out.println(impresora + " IMPRIMIENDO '" + documento
                    + "' durante " + duracion + " ms");
            Thread.sleep(duracion);                   // simula la impresión
            System.out.println(impresora + " TERMINÓ '" + documento + "'");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            System.out.println(impresora + " interrumpida");
        } finally {
            semaforo.release();                       // siempre se libera
        }
    }
}


