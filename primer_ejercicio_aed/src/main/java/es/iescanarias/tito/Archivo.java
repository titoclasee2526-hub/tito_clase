package es.iescanarias.tito;

import java.nio.file.Path;

/**
 * Archivo
 */
public class Archivo {

    private final Path ruta;
       
    public Archivo (){
        this.ruta = Path.of(System.getProperty("user.home"),"diario.txt");
    }

    public Path geRuta(){
        return ruta;
    }

     
    

}