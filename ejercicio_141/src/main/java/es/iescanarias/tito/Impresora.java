package es.iescanarias.tito;

public class Impresora extends Thread {
    private final ColaDeImpresion cola;
    private final String documento;

    public Impresora(int id, ColaDeImpresion cola, String documento) {
        super("Impresora-" + id);
        this.cola = cola;
        this.documento = documento;
    }

    @Override
    public void run() {
        System.out.println(getName() + " solicita imprimir '" + documento + "'");
        cola.imprimeTrabajo(getName(), documento);
    }
}

