import { useState } from 'react'

function ListaEditable() {
  const [items, setItems] = useState([])
  const [input, setInput] = useState('')

  const agregarItem = () => {
    if (input.trim()) {
      setItems([...items, input])
      setInput('')
    }
  }

  const eliminarItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>Lista Editable</h2>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)}
        placeholder="Escribe algo..."
      />
      <button onClick={agregarItem}>Agregar</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => eliminarItem(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaEditable