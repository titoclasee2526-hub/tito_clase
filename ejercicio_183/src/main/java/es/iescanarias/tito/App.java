package es.iescanarias.tito;

/**
 * Hello world!
 *
 */
public class App 
{
    public static void main( String[] args )
    {
        Barberia barberia = new Barberia(3);  // 3 sillas
        for (int i = 1; i <= 10; i++) {
            Cliente cliente = new Cliente(i, barberia);
            cliente.start();
        }
    }
}
