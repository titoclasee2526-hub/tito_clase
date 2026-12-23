package es.iescanarias.tito;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;

public class GestionarDiario {
    ArrayList<String> misLineas = new ArrayList<>();
    Archivo a = new Archivo();

    public void leerDiario() {

        BufferedReader br = null;

        try {
            br = new BufferedReader(new FileReader(a.geRuta().toFile()));
            String linea;
            while ((linea = br.readLine()) != null && !linea.isBlank()) {
                misLineas.add(linea);
            }

        } catch (IOException e) {
            System.err.println("Error al leer:" + e.getMessage());
        } finally {
            if (br != null) {
                try {
                    br.close();

                } catch (IOException e) {
                    System.err.println("Error al cerrar el lector: " + e.getMessage());
                }
            }
        }

        for (String l : misLineas) {
            System.out.println(l);
        }
    }

    public void escribirEnDiario() {

        File f = a.geRuta().toFile();
        try {
            BufferedWriter bw = new BufferedWriter(new FileWriter(f, true));
            BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
            String texto;

            while ((texto = br.readLine()) != null && !texto.isBlank()) {

                misLineas.add(texto);
                bw.write(texto);
                bw.newLine();
            }
            bw.close();
        } catch (IOException e) {
            e.printStackTrace();

        }
    }

}
