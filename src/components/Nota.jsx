import styles from '../css/Nota.module.css'

const Nota =({nota, prioridad, listaNotas, setListaNotas, index}) =>{

    const deleteNota = ()=>{
        setListaNotas(listaNotas.filter((nota, i) => i !== index));
    }
    const clasePrioridad = prioridad === "Alto"? styles.alta: prioridad === "Medio"? styles.media: styles.baja;
    
    return (
        <div className={`${styles.nota} ${clasePrioridad}`}>
            <div>
                <p className="fw-bold mb-1">{nota}</p>
                <small className="text-light">Prioridad: {prioridad}</small>
            </div>
            <button onClick={deleteNota} className="btn btn-danger btn-sm">
                Eliminar
            </button>
        </div>
    )

}

export default Nota;