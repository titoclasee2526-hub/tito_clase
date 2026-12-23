package es.iescanarias.tito;

import java.util.Scanner;

/**
 * Hello world!
 *
 */
public class App 
{
    public static void main( String[] args )
    {

        GestionarDiario diario = new GestionarDiario();
        
        Scanner sc = new Scanner(System.in);

        System.out.println("1 Leer diario");
        System.out.println("2 Escribir en el diario");
        
        switch (sc.nextLine()) {
            case "1" :
                diario.leerDiario();
                break;
            case "2" :
                diario.escribirEnDiario();
                break;
            default:
                throw new AssertionError();
        }
        
   
    }
}
