import { Session } from "next-auth"
import { useEffect, useState } from "react"

export default function Contactos({ session }: { session: Session | null }) {
    const [contactos, setContactos] = useState<any[]>([])
    const [usuarios, setUsuarios] = useState<any[]>([]) // Tipado como array

    const fetchContactos = async () => {
        if (!session) return []
        try {
            const response = await fetch("/api/contactos", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${(session as Session & { accessToken?: string }).accessToken}`,
                }
            })
            if (!response.ok) return []
            return await response.json()
        } catch (error) {
            console.error("Error fetching contactos:", error)
            return []
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchContactos()
            setUsuarios(data.usuarios) // Guardamos el array directamente
            console.log(data.usuarios)
        }
        fetchData()
    }, [session])

  return (
    <div className="flex flex-col gap-4 w-full"> 
      <h3 className="text-lg font-bold">Contactos</h3>
      
      <ul className="flex flex-col gap-2 border-b-2 border-gray-300 pb-2 w-full">
        <li>Lista de Contactos</li>
        {/* Aquí podrías mapear tus contactos si lo deseas */}
      </ul>

      <ul className="flex flex-col gap-2">
        <li className="font-semibold text-sm text-gray-500">Lista de Usuarios</li>
        {usuarios && usuarios.length > 0 ? (
          usuarios.map((u) => (
            <li key={u.id || Math.random()} className="p-3 border rounded flex justify-between items-center">
              <span>{u.name || u.email || "Usuario sin nombre"}</span>
              <button className="cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24"><title>add-outline</title><path fill="currentColor" d="M12.0205 3.25C12.4347 3.25005 12.7705 3.58582 12.7705 4V11.25H20C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75H12.7705V20C12.7705 20.4142 12.4347 20.75 12.0205 20.75C11.6063 20.75 11.2705 20.4142 11.2705 20V12.75H4C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H11.2705V4C11.2705 3.58579 11.6063 3.25 12.0205 3.25Z"/></svg>
              </button>
            </li>
          ))
        ) : (
          <li className="text-gray-400">Cargando usuarios...</li>
        )}
      </ul>
    </div>
  )
}