import { useEffect, useState } from "react"
import type { Producto } from "../../types"
import api from "../../api"

export default function ProductosList() {
    const [productos, setProductos] = useState<Producto[]>([])

    const cargarProductos = async () => {
        const response = await api.get<Producto[]>("/Productos")
        console.log(response);
        setProductos(response.data);
    }

    useEffect(() => {
       cargarProductos();
    }, [])

    return (
        <div className="container">
            <h2>Lista de Productos</h2>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                    </tr>
                </thead>
                <tbody>
                    { productos.map(producto => (
                        <tr key={producto.id}>
                            <td>{producto.id}</td>
                            <td>{producto.nombre}</td>
                            <td>{producto.precio}</td>
                        </tr>
                    )) }
                </tbody>
            </table>
        </div>
    )
}
