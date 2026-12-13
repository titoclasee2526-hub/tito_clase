package es.iescanarias.tito;

import java.util.Random;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ForkJoinPool;
import java.util.stream.IntStream;

/**
 * Hello world!
 *
 */
public class App 
{
    static final int TAMANO = 900_000;
    static final int LIMITE = 900_000_800;
    public static void main( String[] args )
    {
           // Generación de flujo (Stream) de números aleatorios
        int[] lista = new Random().ints(TAMANO, 0, LIMITE).toArray();

        System.out.println("Procesadores disponibles: "
                + Runtime.getRuntime().availableProcessors());
        System.out.println("Paralelismo del ForkJoinPool común: "
                + ForkJoinPool.commonPool().getParallelism());

       
        long ini = System.nanoTime();
        int maxSec = maximoSecuencial(lista);
        long tSec = System.nanoTime() - ini;

        
        Set<String> hilos = ConcurrentHashMap.newKeySet();
        ini = System.nanoTime();
        int maxPar = maximoParalelo(lista, hilos);
        long tPar = System.nanoTime() - ini;

        System.out.println("\nMáximo secuencial: " + maxSec
                + "  (" + tSec / 1_000_000.0 + " ms)");
        System.out.println("Máximo paralelo:   " + maxPar
                + "  (" + tPar / 1_000_000.0 + " ms)");
        System.out.println("Hilos/procesadores involucrados en el cálculo paralelo: "
                + hilos.size());
        hilos.forEach(h -> System.out.println("  - " + h));
    }

    
    static int maximoParalelo(int[] lista, Set<String> hilos) {
        return IntStream.of(lista)
                .parallel()
                .peek(x -> hilos.add(Thread.currentThread().getName()))
                .max()
                .getAsInt();
    }

    static int maximoSecuencial(int[] lista) {
        int max = lista[0];
        for (int x : lista) {
            if (x > max) max = x;
        }
        return max;
    }
    }

