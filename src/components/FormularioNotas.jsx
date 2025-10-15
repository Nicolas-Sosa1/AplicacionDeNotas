
import styles from '../css/FormularioNotas.module.css'
import { useState } from 'react';

const FormularioNotas = ({listaNotas, setListaNotas})=>{

    const [nota, setNota] = useState("")
    const [prioridad, setPrioridad]= useState("")
    const [errores, setErrores]= useState({nota:"", prioridad:""})

    const agregarNotas=(e)=>{
        e.preventDefault()
        const erroresCopia ={...errores}

        if (!nota) {
        erroresCopia.nota = "El campo nota está vacío";
        } else {
        erroresCopia.nota = "";
        }
        
        if (!prioridad || prioridad === "---") {
        erroresCopia.prioridad = "Seleccioná una prioridad";
        } else {
        erroresCopia.prioridad = "";
        }

        setErrores(erroresCopia);

        if (!nota || !prioridad || prioridad === "---") {
        return;
        }
        
        setListaNotas([...listaNotas, {nota, prioridad}])

        setNota("");
        setPrioridad("");       
    }

    return(
        <div>
            <form onSubmit={agregarNotas} className="d-flex flex-column gap-3">
                <input type="text" className="form-control bg-dark text-white border-info" placeholder="Escribe tu nota" value={nota} onChange={(e) => setNota(e.target.value)}/>
                {errores.nota && <p className="text-danger small">{errores.nota}</p>}
                
                <select className="form-select bg-dark text-white border-info" value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
                    <option value="---">Seleccioná prioridad</option>
                    <option value="Alto">Alto</option>
                    <option value="Medio">Medio</option>
                    <option value="Bajo">Bajo</option>
                </select>
                {errores.prioridad && <p className="text-danger small">{errores.prioridad}</p>}
                <button className="btn btn-info fw-bold">Agregar Nota</button>
            </form>
        </div>
    )
}

export default FormularioNotas;