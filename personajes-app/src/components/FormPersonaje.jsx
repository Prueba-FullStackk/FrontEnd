import { useState } from "react";
import { crearPersonaje } from "../services/api";
import axios from "axios";

function FormPersonaje({ onCreated }) {

    const [form, setForm] = useState({
        nombre: "",
        identificacion: "",
        imagen: "",
        rol: "",
        descripcion: "",
        file: null
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const validar = () => {
        let newErrors = {};

        if (!form.nombre.trim()) {
            newErrors.nombre = "El nombre es obligatorio";
        }

        if (!form.identificacion.trim()) {
            newErrors.identificacion = "La identificación es obligatoria";
        }

        if (!form.rol.trim()) {
            newErrors.rol = "El rol es obligatorio";
        }

        if (!form.descripcion.trim()) {
            newErrors.descripcion = "La descripción es obligatoria";
        }

        if (!form.file) {
            newErrors.file = "Debes subir una imagen";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validar()) return;

        try {
            setLoading(true);
            setSuccess(false);

            let imageUrl = "";

            if (form.file) {
                const data = new FormData();
                data.append("file", form.file);

                const res = await axios.post(
                    "http://localhost:8080/api/upload",
                    data
                );

                imageUrl = res.data;
            }

            await crearPersonaje({
                ...form,
                imagen: imageUrl
            });

            setForm({
                nombre: "",
                identificacion: "",
                imagen: "",
                rol: "",
                descripcion: "",
                file: null
            });

            setErrors({});
            setSuccess(true);
            onCreated();

            setTimeout(() => setSuccess(false), 3000);

        } catch (error) {
            alert("Error creando personaje");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h2>Crear Nuevo Personaje</h2>

            {success && (
                <div className="success-message">
                    Personaje creado exitosamente
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        name="nombre"
                        placeholder="Nombre del personaje"
                        value={form.nombre}
                        onChange={handleChange}
                    />
                    {errors.nombre && <span className="error-text">{errors.nombre}</span>}
                </div>

                <div>
                    <input
                        name="identificacion"
                        placeholder="Número de identificación"
                        value={form.identificacion}
                        onChange={handleChange}
                    />
                    {errors.identificacion && <span className="error-text">{errors.identificacion}</span>}
                </div>

                <div>
                    <input
                        name="rol"
                        placeholder="Rol o cargo"
                        value={form.rol}
                        onChange={handleChange}
                    />
                    {errors.rol && <span className="error-text">{errors.rol}</span>}
                </div>

                <div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            setForm({ ...form, file: e.target.files[0] });
                            setErrors({ ...errors, file: "" });
                        }}
                        className="file-input"
                    />
                    {form.file && <span className="file-name">{form.file.name}</span>}
                    {errors.file && <span className="error-text">{errors.file}</span>}
                </div>

                <div className="full-width">
                    <textarea
                        name="descripcion"
                        placeholder="Descripción del personaje"
                        value={form.descripcion}
                        onChange={handleChange}
                    />
                    {errors.descripcion && <span className="error-text">{errors.descripcion}</span>}
                </div>

                <div className="full-width submit-container">
                    <button type="submit" disabled={loading}>
                        {loading ? "Creando..." : "Crear Personaje"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default FormPersonaje;
