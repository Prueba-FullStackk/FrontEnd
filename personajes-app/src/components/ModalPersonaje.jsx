import { useState } from "react";
import { actualizarPersonaje } from "../services/api";
import axios from "axios";
import "../styles/modal.css";

function ModalPersonaje({ personaje, onClose, onUpdated }) {

    const [form, setForm] = useState({ ...personaje });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async () => {
        setLoading(true);

        try {
            let imageUrl = form.imagen;

            if (form.file) {
                const data = new FormData();
                data.append("file", form.file);

                const res = await axios.post(
                    "http://localhost:8080/api/upload",
                    data
                );

                imageUrl = res.data;
            }

            await actualizarPersonaje(personaje.id, {
                ...form,
                imagen: imageUrl
            });

            onUpdated();
            onClose();
        } catch (error) {
            alert("Error actualizando personaje");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Editar Personaje</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <div className="modal-imagen">
                        <img src={form.imagen} alt={form.nombre} />
                    </div>

                    <div className="modal-form">
                        <div>
                            <label>Nombre</label>
                            <input name="nombre" value={form.nombre} onChange={handleChange} />
                        </div>

                        <div>
                            <label>Identificación</label>
                            <input name="identificacion" value={form.identificacion} onChange={handleChange} />
                        </div>

                        <div>
                            <label>Rol</label>
                            <input name="rol" value={form.rol} onChange={handleChange} />
                        </div>

                        <div>
                            <label>Nueva imagen</label>
                            <input type="file" accept="image/*" onChange={(e) => setForm({...form, file: e.target.files[0]})} />
                        </div>

                        <div className="full-width">
                            <label>Descripción</label>
                            <textarea name="descripcion" value={form.descripcion} onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-cancelar" onClick={onClose}>Cancelar</button>
                    <button className="btn-guardar" onClick={handleUpdate} disabled={loading}>
                        {loading ? "Guardando..." : "Guardar cambios"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ModalPersonaje;
