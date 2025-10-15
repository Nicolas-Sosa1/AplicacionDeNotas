import styles from '../css/FiltrarNotas.module.css';

const FiltrarNotas =({filtrar, setFiltrar})=>{
    return(
        <div className="mt-3">
            <select  className="form-select bg-dark text-white border-info" name="prioridad" id="prioridad" value={filtrar} onChange={e => setFiltrar(e.target.value)}>
                <option value="---">---</option>
                <option value="Alto">Alto</option>
                <option value="Medio">Medio</option>
                <option value="Bajo">Bajo</option>
            </select>
        </div>
    )
}

export default FiltrarNotas;