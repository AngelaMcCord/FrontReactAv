import { useForm } from "react-hook-form"

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded shadow-md w-80"
      >
        <h2 className="text-xl font-bold mb-4">Formulario</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Email"
          {...register("email", { required: "Email obligatorio" })}
        />

        {errors.email && (
          <p className="text-red-500 text-sm">
            {errors.email.message}
          </p>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 mt-4 w-full rounded"
        >
          Enviar
        </button>
      </form>
    </div>
  )
}

export default App
