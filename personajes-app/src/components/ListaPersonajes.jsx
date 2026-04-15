import { useEffect, useState } from "react";
import { getPersonajes, eliminarPersonaje } from "../services/api";
import ModalPersonaje from "./ModalPersonaje";
import Card from "./Card"; 
import "../styles/ListaPersonajes.css";

function ListaPersonajes() {
    const [personajes, setPersonajes] = useState([]);
    const [orden, setOrden] = useState("fecha");
    const [seleccionado, setSeleccionado] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const cargarPersonajes = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await getPersonajes(orden);
            setPersonajes(res.data);

        } catch (err) {
            setError("Error cargando personajes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarPersonajes();
    }, [orden]);

    const eliminar = async (id) => {
        if (!window.confirm("¿Seguro que quieres eliminar este personaje?")) return;

        await eliminarPersonaje(id);
        cargarPersonajes();
    };

    return (
        <div className="lista-container">
            <h2>Nuestros Personajes</h2>

            <div className="controles">
                <button 
                    className={orden === "nombre" ? "active" : ""}
                    onClick={() => setOrden("nombre")}
                >
                    Ordenar por Nombre
                </button>

                <button 
                    className={orden === "fecha" ? "active" : ""}
                    onClick={() => setOrden("fecha")}
                >
                    Ordenar por Fecha
                </button>
            </div>

            {loading && <div className="loading">Cargando personajes</div>}
            
            {error && <div className="error-message">{error}</div>}

            {!loading && personajes.length === 0 && !error && (
                <div className="empty-state">
                    <h3>No hay personajes</h3>
                    <p>Crea tu primer personaje usando el formulario de arriba</p>
                </div>
            )}

            <div className="lista">
                {personajes.map((p) => (
                    <Card
                        key={p.id}
                        personaje={p}
                        eliminar={eliminar}
                        setSeleccionado={setSeleccionado}
                    />
                ))}
            </div>

            {seleccionado && (
                <ModalPersonaje
                    personaje={seleccionado}
                    onClose={() => setSeleccionado(null)}
                    onUpdated={cargarPersonajes}
                />
            )}
        </div>
    );
}

export default ListaPersonajes;
