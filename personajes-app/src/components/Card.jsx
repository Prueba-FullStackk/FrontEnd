import "../styles/card.css";
import { useEffect, useRef, useState } from "react";

function Card({ personaje, eliminar, setSeleccionado }) {
    const ref = useRef();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold: 0.2 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`card-animado ${visible ? "show" : ""}`}>
            <div className="card-imagen-container">
                <img src={personaje.imagen} alt={personaje.nombre} />
                <div className="card-badge">{personaje.rol}</div>
            </div>
            <h3>{personaje.nombre}</h3>
            <p className="card-id">ID: {personaje.identificacion}</p>

            <div className="card-buttons">
                <button 
                    className="btn-icon btn-ver" 
                    onClick={() => setSeleccionado(personaje)}
                    title="Ver detalles"
                >
                    👁
                </button>
                <button 
                    className="btn-icon btn-editar" 
                    onClick={() => setSeleccionado(personaje)}
                    title="Editar"
                >
                    ✏️
                </button>
                <button 
                    className="btn-icon btn-eliminar" 
                    onClick={() => eliminar(personaje.id)}
                    title="Eliminar"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
}

export default Card;
