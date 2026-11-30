import { useState } from "react"
import api from "../../api/api.js"
import Aside from "../../components/Aside.jsx"

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#a6ee1f]"

const formularioVazio = {
  nome_completo: "",
  CPF: "",
  email: "",
  telefone: "",
  especializacao: "",
  senha: "",
}

export default function CadastroProfessores({ user, setUser }) {
  const [form, setForm] = useState(formularioVazio)
  const [salvando, setSalvando] = useState(false)
  const [mensagem, setMensagem] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    const valor = ["CPF", "telefone"].includes(name)
      ? value.replace(/\D/g, "")
      : value

    setForm((atual) => ({ ...atual, [name]: valor }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem(null)
    setSalvando(true)

    try {
      await api.post("/professores/cadastro", form)
      setForm(formularioVazio)
      setMensagem({
        tipo: "sucesso",
        texto: "Professor cadastrado com sucesso.",
      })
    } catch (error) {
      setMensagem({
        tipo: "erro",
        texto:
          error.response?.data?.error ||
          error.response?.data?.message ||
          "Não foi possível cadastrar o professor.",
      })
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f3f5ef] pb-20 text-[#111310] md:pb-0">
      <Aside user={user} setUser={setUser} />

      <main className="min-w-0 flex-1 px-6 py-10 md:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Cadastrar professor</h1>
          <p className="mt-2 text-sm text-[#111310]/60">
            Preencha os dados e defina uma senha inicial para o acesso do
            professor.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
          >
            <div>
              <label
                htmlFor="nome_completo"
                className="mb-2 block text-sm font-semibold"
              >
                Nome completo
              </label>
              <input
                id="nome_completo"
                name="nome_completo"
                autoComplete="name"
                required
                maxLength={40}
                value={form.nome_completo}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="CPF"
                  className="mb-2 block text-sm font-semibold"
                >
                  CPF
                </label>
                <input
                  id="CPF"
                  name="CPF"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  minLength={11}
                  maxLength={11}
                  value={form.CPF}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="telefone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Telefone
                </label>
                <input
                  id="telefone"
                  name="telefone"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  maxLength={11}
                  value={form.telefone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={35}
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="especializacao"
                  className="mb-2 block text-sm font-semibold"
                >
                  Especialização
                </label>
                <input
                  id="especializacao"
                  name="especializacao"
                  required
                  maxLength={20}
                  value={form.especializacao}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="senha"
                className="mb-2 block text-sm font-semibold"
              >
                Senha inicial
              </label>
              <input
                id="senha"
                name="senha"
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={form.senha}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {mensagem && (
              <p
                role={mensagem.tipo === "erro" ? "alert" : "status"}
                className={`text-sm font-medium ${
                  mensagem.tipo === "sucesso"
                    ? "text-green-700"
                    : "text-red-700"
                }`}
              >
                {mensagem.texto}
              </p>
            )}

            <button
              type="submit"
              disabled={salvando}
              className="w-full rounded-xl bg-[#a6ee1f] py-3 font-bold text-[#111310] transition hover:bg-[#95d91b] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
            >
              {salvando ? "Cadastrando..." : "Cadastrar professor"}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
