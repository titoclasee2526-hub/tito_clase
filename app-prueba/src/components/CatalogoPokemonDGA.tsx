import { useState, useEffect } from 'react';
import axios from 'axios';
import type { AxiosResponse } from 'axios';
import './CatalogoPokemonDGA.css';

interface PokeAPIListItem {
    name: string;
    url: string;
}





interface PokeAPIResponseList {
    count: number;
    results: PokeAPIListItem[];
}

export interface PokemonDetalle {
    id: number;
    nombre: string;
    imagen: string;
    altura: number; // decímetros
    peso: number;   // hectogramos
    tipos: string[]; // Tipos de pokémon (por ejemplo: ["fuego", "agua"])
}

type Orden = 'ninguno' | 'peso-desc' | 'altura-asc';

export function CatalogoPokemonDGA() {
    const nombreAlumno: string = "Daniel Gonzalez Alonso";

    // Triada de estados asíncronos
    const [pokemonList, setPokemonList] = useState<PokemonDetalle[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Ampliación
    const [busqueda, setBusqueda] = useState<string>('');
    const [orden, setOrden] = useState<Orden>('ninguno');
    const [pagina, setPagina] = useState<number>(1);
    const [porPagina, setPorPagina] = useState<number>(12); // Tamaño de página fijo
    // Inicial D (A-F): 12 Pokémon | tema-fuego
    const [totalApi, setTotalApi] = useState<number>(0);;
    const temaClase: string = 'tema-fuego';

    const obtenerPokemon = async () => {
        try {
            setCargando(true);
            setError(null);

            // Petición 1: pedir solo 1 registro para conocer el total actual de la API
            const respuestaTotal = await axios.get<PokeAPIResponseList>(
                'https://pokeapi.co/api/v2/pokemon?limit=1'
            );
            const total = respuestaTotal.data.count;
            setTotalApi(total);

            // Petición 2: listado completo usando el total como límite
            const respuestaLista = await axios.get<PokeAPIResponseList>(
                `https://pokeapi.co/api/v2/pokemon?limit=${total}&offset=0`
            );

            // Petición 3: detalles en paralelo, por lotes de 50 para no saturar la API
            const TAMANO_LOTE = 50;
            const resultados = respuestaLista.data.results;
            const respuestasDetalle: AxiosResponse[] = [];

            for (let i = 0; i < resultados.length; i += TAMANO_LOTE) {
                const lote = resultados
                    .slice(i, i + TAMANO_LOTE)
                    .map((item) => axios.get(item.url));
                respuestasDetalle.push(...(await Promise.all(lote)));
            }

            const datosFormateados: PokemonDetalle[] = respuestasDetalle.map((res) => ({
                id: res.data.id,
                nombre: res.data.name,
                imagen:
                    res.data.sprites.front_default ||
                    res.data.sprites.other?.['official-artwork']?.front_default,
                altura: res.data.height,
                peso: res.data.weight,
                tipos: res.data.types.map((t: any) => t.type.name),
            }));

            setPokemonList(datosFormateados);
        } catch (err) {
            console.error("Error consultando PokeAPI:", err);
            setError("No se pudo conectar con el servidor de PokeAPI. Revisa tu conexión a Internet.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerPokemon();
    }, []);

    // Ampliación: filtrar y luego ordenar (sobre una copia, sin mutar el estado)
    const pokemonVisibles = pokemonList
        .filter((p) => p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()))
        .sort((a, b) => {
            if (orden === 'peso-desc') return b.peso - a.peso;
            if (orden === 'altura-asc') return a.altura - b.altura;
            return 0;
        });
    const totalPaginas = Math.max(1, Math.ceil(pokemonVisibles.length / porPagina));
    const paginaActual = Math.min(pagina, totalPaginas);
    const inicio = (paginaActual - 1) * porPagina;
    const pokemonPagina = pokemonVisibles.slice(inicio, inicio + porPagina);


    return (
        <div className={`catalogo-contenedor ${temaClase}`}>
            <header className="cabecera-catalogo">
                <h2>Práctica 02.22: Consumo de PokeAPI con Axios</h2>
                <p><strong>Estudiante:</strong> {nombreAlumno}</p>
                <p><small>Registros en la API: {totalApi} | Cargados: {pokemonList.length}</small></p>      </header>

            {cargando && (
                <div className="panel-cargando">
                    <span className="spinner-icono">⚙️</span>
                    <p>Cargando datos desde PokeAPI con Axios...</p>
                </div>
            )}

            {error && !cargando && (
                <div className="panel-error">
                    <p>⚠️ {error}</p>
                    <button className="btn-reintentar" onClick={obtenerPokemon}>
                        🔄 Reintentar Petición
                    </button>
                </div>
            )}

            {!cargando && !error && (
                <>
                    {/* Buscador y ordenación */}
                    <div className="barra-controles">
                        <input
                            type="text"
                            className="input-busqueda"
                            placeholder="🔍 Buscar Pokémon por nombre..."
                            value={busqueda}
                            // Buscador
                            onChange={(e) => { setBusqueda(e.currentTarget.value); setPagina(1); }}

                        // Ordenación
                        />
                        <select
                            className="select-orden"
                            value={orden}
                            onChange={(e) => { setOrden(e.currentTarget.value as Orden); setPagina(1); }}
                        >
                            <option value="ninguno">Sin ordenar</option>
                            <option value="peso-desc">Peso: mayor a menor</option>
                            <option value="altura-asc">Altura: menor a mayor</option>
                        </select>

                        <select
                            className="select-orden"
                            value={porPagina}
                            onChange={(e) => { setPorPagina(Number(e.currentTarget.value)); setPagina(1); }}
                        >
                            <option value={10}>10 por página</option>
                            <option value={20}>20 por página</option>
                        </select>
                    </div>

                    {pokemonPagina.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#94a3b8' }}>
                            Ningún Pokémon coincide con la búsqueda.
                        </p>
                    ) : (
                        <div className="grilla-pokemon">
                            {pokemonPagina.map((pokemon) => {
                                const alturaMetros = (pokemon.altura / 10).toFixed(1);
                                const pesoKg = (pokemon.peso / 10).toFixed(1);

                                return (
                                    <article key={pokemon.id} className="tarjeta-pokemon">
                                        <div className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</div>
                                        <img
                                            src={pokemon.imagen}
                                            alt={pokemon.nombre}
                                            className="pokemon-imagen"
                                            loading="lazy"
                                        />
                                        <h3 className="pokemon-nombre">{pokemon.nombre}</h3>

                                        {/* Badges de tipo */}
                                        <div className="tipos-pokemon">
                                            {pokemon.tipos.map((tipo) => (
                                                <span key={tipo} className={`badge-tipo tipo-${tipo}`}>
                                                    {tipo}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="metrica-box">
                                            <div className="metrica-item">
                                                <span>Altura</span>
                                                <strong>{alturaMetros} m</strong>
                                            </div>
                                            <div className="metrica-item">
                                                <span>Peso</span>
                                                <strong>{pesoKg} kg</strong>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                    <div className="paginacion">
                        <button onClick={() => setPagina(1)} disabled={paginaActual === 1}>⏮</button>
                        <button onClick={() => setPagina(paginaActual - 1)} disabled={paginaActual === 1}>
                            ◀ Anterior
                        </button>
                        <span>Página {paginaActual} de {totalPaginas}</span>
                        <button onClick={() => setPagina(paginaActual + 1)} disabled={paginaActual === totalPaginas}>
                            Siguiente ▶
                        </button>
                        <button onClick={() => setPagina(totalPaginas)} disabled={paginaActual === totalPaginas}>⏭</button>
                    </div>
                </>

            )}
        </div>
    );
}

export default CatalogoPokemonDGA;