import FormPersonaje from "./components/FormPersonaje";
import ListaPersonajes from "./components/ListaPersonajes";
import Portada from "./components/Portada";
import { useState } from "react";

function App() {

  const [refresh, setRefresh] = useState(0);

  const recargar = () => {
    setRefresh(prev => prev + 1);
  };
  return (
    <>
      <Portada />

      <div className="main-content">
        <h1>Gestión de Personajes</h1>

        <FormPersonaje onCreated={recargar} />
        <ListaPersonajes refresh={refresh}/>
      </div>
    </>
  );
}

export default App;