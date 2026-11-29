import { useState } from "react"
import { Link } from "react-router-dom"
import api from "../api/api.js"

export default function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [mensagem, setMensagem] = useState("")
  const [erro, setErro] = useState("")
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setEnviando(true)
    setMensagem("")
    setErro("")

    try {
      const { data } = await api.post("/auth/forgot-password", { email })
      setMensagem(data.message)
    } catch (error) {
      setErro(
        error.response?.data?.error ||
          "Não foi possível processar a solicitação. Tente novamente.",
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f5ef] px-6 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm"
      >
        <div className="mb-8 text-3xl font-extrabold tracking-tight">
          <span className="text-[#a6ee1f]">PULSO</span>
          <span className="text-[#111310]">FIT</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#111310]">
          Esqueceu a senha?
        </h1>
        <p className="mt-2 text-sm text-[#111310]/60">
          Informe o e-mail da sua conta para receber uma senha temporária.
        </p>

        <label className="mt-6 block text-sm font-semibold text-[#111310]">
          E-mail
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@exemplo.com"
            className="mt-2 w-full rounded-xl border border-[#111310]/10 px-4 py-3 font-normal outline-none focus:border-[#a6ee1f]"
          />
        </label>

        {erro && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {erro}
          </p>
        )}
        {mensagem && (
          <p role="status" className="mt-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">
            {mensagem}
          </p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="mt-6 w-full rounded-xl bg-[#a6ee1f] py-3 text-sm font-bold text-[#111310] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {enviando ? "Enviando..." : "Enviar senha temporária"}
        </button>

        <Link
          to="/login"
          className="mt-5 block text-center text-sm font-semibold text-[#5a8a0f] hover:text-[#111310]"
        >
          Voltar ao login
        </Link>
      </form>
    </main>
  )
}
