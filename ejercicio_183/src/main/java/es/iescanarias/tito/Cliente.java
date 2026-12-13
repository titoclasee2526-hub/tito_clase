package es.iescanarias.tito;
import java.util.Random;
import java.util.concurrent.TimeUnit;

/** Un cliente espera 5 s por un asiento; si lo consigue, lo atiende un barbero (0-10 s). */
public class Cliente extends Thread {

    private static final Random rnd = new Random();
    private final int id;
    private final Barberia barberia;

    public Cliente(int id, Barberia barberia) {
        this.id = id;
        this.barberia = barberia;
    }

    @Override
    public void run() {
        System.out.println("[i] Cliente #" + id + " está intentando obtener un asiento.");
        try {
            if (barberia.tomarAsiento(5 * 1000, TimeUnit.MILLISECONDS)) {
                try {
                    System.out.println("[i] Cliente #" + id + " obtiene Asiento.");
                    Thread.sleep(rnd.nextInt(10_000));              // servicio: 0 a 10 s
                } finally {
                    barberia.levantarse();                      // fin del servicio
                    System.out.println("[i] Cliente #" + id + " ha liberado el asiento.");
                }
            } else {
                System.out.println("[i] Cliente #" + id + " ha dejado la barbería.");
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
