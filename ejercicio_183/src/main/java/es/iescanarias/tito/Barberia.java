package es.iescanarias.tito;
import java.util.concurrent.Semaphore;

public class Barberia {
    private final Semaphore sillas;


    public Barberia(int numeroSillas) {
        this.sillas = new Semaphore(numeroSillas,true);
    }

    public boolean sentarse() {
        return sillas.tryAcquire();
    }


    public boolean tomarAsiento(long tiempo, java.util.concurrent.TimeUnit unidad) throws InterruptedException   {
        return sillas.tryAcquire(tiempo, unidad);
    }

    public void levantarse() {
        sillas.release();
    }
}
