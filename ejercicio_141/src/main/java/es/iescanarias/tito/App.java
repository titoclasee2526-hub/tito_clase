package es.iescanarias.tito;

/**
 * Hello world!
 *
 */
public class App 
{
    public static void main( String[] args ) throws InterruptedException {
           ColaDeImpresion cola = new ColaDeImpresion();

        // Lista[] de 5 hilos (una impresora por hilo)
        Impresora[] impresoras = new Impresora[5];
        for (int i = 0; i < impresoras.length; i++) {
            impresoras[i] = new Impresora(i + 1, cola, "Documento_" + (i + 1) + ".pdf");
        }

        for (Impresora p : impresoras) {
            p.start();
        }
        for (Impresora p : impresoras) {
            p.join();
        }

        System.out.println("Todos los trabajos han sido impresos.");
    }

    }

