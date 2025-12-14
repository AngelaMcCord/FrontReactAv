import { useForm } from "react-hook-form"

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    console.log("Datos enviados:", data)
    alert("Formulario enviado correctamente :3")
  }

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-pink-600 text-center mb-6">
          Regístrate a una gran aventura :D
        </h1>

        {/* Nombre */}
        <div className="mb-4">
          <label className="block text-pink-700 font-medium mb-1">
            Nombre completo
          </label>
          <input
            type="text"
            placeholder="Ej: Ana Pérez"
            className="w-full border border-pink-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            {...register("nombre", {
              required: "El nombre es obligatorio",
              minLength: {
                value: 3,
                message: "Debe tener al menos 3 caracteres",
              },
            })}
          />
          {errors.nombre && (
            <p className="text-sm text-red-500 mt-1">
              {errors.nombre.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-pink-700 font-medium mb-1">
            Correo electrónico
          </label>
          <input
            type="email"
            placeholder="ejemplo@email.com"
            className="w-full border border-pink-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            {...register("email", {
              required: "El correo es obligatorio",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Correo no válido",
              },
            })}
          />
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Edad */}
        <div className="mb-4">
          <label className="block text-pink-700 font-medium mb-1">
            Edad
          </label>
          <input
            type="number"
            placeholder="Ej: 22"
            className="w-full border border-pink-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            {...register("edad", {
              required: "La edad es obligatoria",
              min: {
                value: 18,
                message: "Debes ser mayor de 18 años",
              },
            })}
          />
          {errors.edad && (
            <p className="text-sm text-red-500 mt-1">
              {errors.edad.message}
            </p>
          )}
        </div>

        {/* Contraseña */}
        <div className="mb-6">
          <label className="block text-pink-700 font-medium mb-1">
            Contraseña
          </label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            className="w-full border border-pink-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: {
                value: 6,
                message: "Debe tener al menos 6 caracteres",
              },
            })}
          />
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition"
        >
          Registrarse
        </button>
      </form>
    </div>
  )
}

export default App
