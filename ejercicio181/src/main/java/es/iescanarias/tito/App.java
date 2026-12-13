package es.iescanarias.tito;

/**
 * Hello world!
 *
 */
import java.util.List;
import java.util.Random;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.LinkedBlockingDeque;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.TimeUnit;

/**
 * Ejercicio 1.8.1 - Línea de empaquetado de bombillas.
 * Dos pools: TÉCNICOS (comprueban) y OPERARIOS (empaquetan).
 * La línea se para 2 veces; las bombillas comprobadas pero no empaquetadas
 * quedan en 'comprobadas' y tienen prioridad al reiniciar.
 */
public class App {

    private static final int MAX_PROBADOR_TIEMPO = 2 * 1000;   // milisegundos
    private static final int MAX_EMBALADOR_TIEMPO = 2 * 1000;  // milisegundos
    private static final int TECNICO_PROBADOR = 3;
    private static final int TECNICO_EMBALAJE = 2;
    private static final int TIEMPO_FINAL =
            (MAX_PROBADOR_TIEMPO + MAX_EMBALADOR_TIEMPO) * (TECNICO_PROBADOR + TECNICO_EMBALAJE);

    private static final int BOMBILLAS_POR_SESION = 12;
    // Sesión 1 y 2: se interrumpen a los 6 s. Sesión 3: espera TIEMPO_FINAL.
    private static final long[] ESPERA_SESION = {6000, 6000, TIEMPO_FINAL};

    private static final Random obj_rnd = new Random();

    // Bombillas comprobadas pendientes de empaquetar (las remanentes van al principio)
    private static final LinkedBlockingDeque<Integer> comprobadas = new LinkedBlockingDeque<>();

    public static void main(String[] args) throws InterruptedException {

        for (int sesion = 0; sesion < ESPERA_SESION.length; sesion++) {

            if (sesion > 0) {
                System.out.println("\n[i] Comenzando la línea de empaquetado otra vez.\n");
            }
            System.out.println("[i] Inicio del proceso de empaquetado...");
            System.out.println("[i] Bombillas restantes de la ejecución anterior:");
            List<String> restantes = comprobadas.stream().map(b -> "--> bombilla-" + b).toList();
            System.out.println(restantes + "\n");

            ExecutorService probadores = Executors.newFixedThreadPool(TECNICO_PROBADOR);
            ExecutorService embaladores = Executors.newFixedThreadPool(TECNICO_EMBALAJE);

            // Las remanentes se empaquetan primero (están al principio de la cola)
            int pendientes = comprobadas.size();
            for (int i = 0; i < pendientes; i++) {
                embaladores.submit(App::embalar);
            }

            // Llegan bombillas nuevas para comprobar
            for (int i = 0; i < BOMBILLAS_POR_SESION; i++) {
                int id = obj_rnd.nextInt(1000);
                probadores.submit(() -> comprobar(id, embaladores));
            }

            // PARADA controlada con awaitTermination(TIEMPO)
            long limite = System.currentTimeMillis() + ESPERA_SESION[sesion];
            boolean interrumpida = false;

            probadores.shutdown();
            if (!probadores.awaitTermination(ESPERA_SESION[sesion], TimeUnit.MILLISECONDS)) {
                System.out.println("[!]Parando la línea de empaquetado...");
                interrumpida = true;
                probadores.shutdownNow();
                probadores.awaitTermination(2000, TimeUnit.MILLISECONDS);
            }

            embaladores.shutdown();
            long resto = Math.max(0, limite - System.currentTimeMillis());
            if (!embaladores.awaitTermination(resto, TimeUnit.MILLISECONDS)) {
                if (!interrumpida) {
                    System.out.println("[!]Parando la línea de empaquetado...");
                    interrumpida = true;
                }
                embaladores.shutdownNow();
                embaladores.awaitTermination(2000, TimeUnit.MILLISECONDS);
            }

            if (interrumpida) {
                System.out.println("[i] La cinta de empaquetado se ha interrumpido.");
            } else {
                System.out.println("[i] La cinta de empaquetado ha terminado la sesión.");
            }
        }

        System.out.println("\n[i] Bombillas comprobadas sin empaquetar al final: " + comprobadas.size());
    }

    // COMPROBAR: el técnico prueba la bombilla y la deja lista para empaquetar
    private static void comprobar(int id, ExecutorService embaladores) {
        try {
            Thread.sleep(obj_rnd.nextInt(MAX_PROBADOR_TIEMPO));
            System.out.println("Chequeada: --> bombilla-" + id + " por el técnico: " + identificaHilo());
            comprobadas.addLast(id);
            embaladores.submit(App::embalar);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();          // no llegó a comprobarse
        } catch (RejectedExecutionException e) {
            // La línea se paró: la bombilla queda en 'comprobadas' para la siguiente sesión
        }
    }

    // EMPAQUETAR: el operario toma la primera bombilla pendiente (prioridad a las remanentes)
    private static void embalar() {
        Integer id = comprobadas.pollFirst();
        if (id == null) return;
        try {
            Thread.sleep(obj_rnd.nextInt(MAX_EMBALADOR_TIEMPO));
            System.out.println("Empaquetada: --> bombilla-" + id + " por el operario: " + identificaHilo());
        } catch (InterruptedException e) {
            comprobadas.addFirst(id);                    // sigue sin empaquetar
            Thread.currentThread().interrupt();
        }
    }

    // Nombre del hilo: "pool-3-thread-1" -> "pool nº3 tarea nº1"
    private static String identificaHilo() {
        String n = Thread.currentThread().getName();
        String pool = n.substring(5, n.indexOf("-thread"));
        char hilo = n.charAt(n.length() - 1);
        return "pool nº" + pool + " tarea nº" + hilo;
    }
}
