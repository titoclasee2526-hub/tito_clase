package es.iescanarias.tito;

/**
 * Hello world!
 *
 */
import java.util.Random;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

/**
 * Ejercicio 1.8.2 - Línea de empaquetado con SISTEMA AUTOMÁTICO (Callable + Future).
 *
 * - COMPROBADOR: tarea Callable (lambda) que devuelve la bombilla comprobada
 *   o lanza BombillaDefectuosaException.
 * - SISTEMA AUTOMÁTICO (main): envía la petición con submit(), espera el
 *   resultado con Future.get(), pasa la bombilla al EMPAQUETADOR y repite.
 *   Si get() lanza ExecutionException, inspecciona la causa.
 * - La línea se interrumpe 2 veces (shutdown + awaitTermination(TIEMPO_FINAL));
 *   al reiniciar la última sesión todo está empaquetado (sin remanentes).
 */
public class App {

    private static final int MAX_PROBADOR_TIEMPO = 2 * 1000;    // milisegundos
    private static final int MAX_EMBALADOR_TIEMPO = 2 * 1000;   // milisegundos
    private static final int TECNICO_PROBADOR = 3;
    private static final int TECNICO_EMBALAJE = 2;
    private static final int TIEMPO_FINAL =
            (MAX_PROBADOR_TIEMPO + MAX_EMBALADOR_TIEMPO) * (TECNICO_PROBADOR + TECNICO_EMBALAJE);

    private static final int SESIONES = 3;                      // 2 interrupciones + sesión final
    private static final int BOMBILLAS_POR_SESION = 8;

    private static final Random obj_rnd = new Random();

    static class BombillaDefectuosaException extends Exception {
        public BombillaDefectuosaException(String mensaje) {
            super(mensaje);
        }
    }

    public static void main(String[] args) throws InterruptedException {

        int defectuosas = 0;

        for (int sesion = 1; sesion <= SESIONES; sesion++) {

            if (sesion > 1) {
                System.out.println("\n[i] Comenzando la línea de empaquetado otra vez.\n");
            }
            System.out.println("[i] Inicio del proceso de empaquetado...");

            ExecutorService probadores = Executors.newFixedThreadPool(TECNICO_PROBADOR);
            ExecutorService embaladores = Executors.newFixedThreadPool(TECNICO_EMBALAJE);

            for (int i = 0; i < BOMBILLAS_POR_SESION; i++) {
                final int id = obj_rnd.nextInt(1000);

                // SISTEMA AUTOMÁTICO -> COMPROBADOR: "revisa esta bombilla concreta"
                // Callable con lambda: devuelve un resultado y puede lanzar una excepción
                Future<Integer> obj_future = probadores.submit(() -> {
                    Thread.sleep(obj_rnd.nextInt(MAX_PROBADOR_TIEMPO));
                    if (obj_rnd.nextInt(100) < 15) {
                        throw new BombillaDefectuosaException("[!] Defecto: bombilla-" + id);
                    }
                    System.out.println("[i] Chequeada: bombilla-" + id);
                    return id;
                });

                try {
                    // El SISTEMA AUTOMÁTICO espera a que el COMPROBADOR termine
                    int comprobada = obj_future.get();

                    // Bombilla correcta: se pasa al EMPAQUETADOR y se repite el proceso
                    embaladores.submit(() -> {
                        try {
                            Thread.sleep(obj_rnd.nextInt(MAX_EMBALADOR_TIEMPO));
                            System.out.println("Empaquetada: bombilla-" + comprobada);
                        } catch (InterruptedException ie) {
                            Thread.currentThread().interrupt();
                        }
                    });

                } catch (ExecutionException e) {
                    // Bombilla defectuosa: el SISTEMA AUTOMÁTICO inspecciona la causa
                    System.out.println("[!] Excepción: " + e);
                    if (e.getCause() instanceof BombillaDefectuosaException) {
                        defectuosas++;
                    }
                }
            }

            // Parada de la línea (se interrumpe en las sesiones 1 y 2)
            if (sesion < SESIONES) {
                System.out.println("[!]Parando la línea de empaquetado...");
            }
            probadores.shutdown();
            embaladores.shutdown();
            probadores.awaitTermination(TIEMPO_FINAL, TimeUnit.MILLISECONDS);
            embaladores.awaitTermination(TIEMPO_FINAL, TimeUnit.MILLISECONDS);

            if (sesion < SESIONES) {
                System.out.println("[i] La cinta de empaquetado se ha interrumpido.");
            } else {
                System.out.println("[i] La cinta de empaquetado ha terminado: todas las bombillas están empaquetadas.");
            }
        }

        System.out.println("\n[i] Bombillas defectuosas detectadas: " + defectuosas);
    }
}
