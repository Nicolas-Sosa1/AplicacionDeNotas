import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import FormularioNotas from './components/FormularioNotas'
import FiltrarNotas from './components/FiltrarNotas'
import Nota from './components/Nota'

function App() {

  const [listaNotas, setListaNotas]= useState([])
  const [filtrar, setFiltrar] = useState("")
  
  const listaFiltrada =!filtrar || filtrar === "---"? listaNotas: listaNotas.filter(note => note.prioridad === filtrar);

  return (
    <>
    <div className="card text-white bg-dark shadow-lg p-3 mb-3" style={{ width: "400px", margin: "auto" }}>
      <div className="card-header text-center">
        <h2 className="fw-bold text-info">Notas</h2>
        <FormularioNotas listaNotas={listaNotas} setListaNotas={setListaNotas} />
      </div>
      <div className="card-body">
        <FiltrarNotas filtrar={filtrar} setFiltrar={setFiltrar} />
        <hr />
        {listaFiltrada.length > 0 ? (listaFiltrada.map((n, index) => (<Nota key={index} nota={n.nota} prioridad={n.prioridad} listaNotas={listaNotas} setListaNotas={setListaNotas} index={index}/>))) : (<p className="text-muted text-center">No hay notas para mostrar</p>)}
      </div>
    </div>
    </>
  )
}

export default App
