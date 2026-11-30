import { useEffect, useState } from "react"
import api from "../../api/api.js"
import Aside from "../../components/Aside.jsx"

export default function Configuracoes({ user, setUser }) {
  const [diasAtrasoBloqueio, setDiasAtrasoBloqueio] = useState("")
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")
  const [mensagem, setMensagem] = useState("")
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    api.get("/admins/configuracoes")
      .then(({ data }) => {
        setDiasAtrasoBloqueio(String(data.configuracoes.diasAtrasoBloqueio))
      })
      .catch((error) => {
        setErro(
          error.response?.data?.error || "Não foi possível carregar as configurações.",
        )
      })
      .finally(() => setCarregando(false))
  }, [])

  async function salvarConfiguracoes(event) {
    event.preventDefault()
    setErro("")
    setMensagem("")
    setSalvando(true)

    try {
      const { data } = await api.put("/admins/configuracoes", {
        configuracoes: {
          diasAtrasoBloqueio: Number(diasAtrasoBloqueio),
        },
      })
      setDiasAtrasoBloqueio(String(data.configuracoes.diasAtrasoBloqueio))
      setMensagem(data.message)
    } catch (error) {
      setErro(
        error.response?.data?.error || "Não foi possível salvar as configurações.",
      )
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f3f5ef] pb-20 text-[#172016] md:pb-0">
      <Aside user={user} setUser={setUser} />
      <div className="min-w-0 flex-1">
        <header className="border-b border-[#172016]/10 bg-white px-5 py-5 sm:px-8">
          <p className="text-xs text-gray-500">Painel administrativo</p>
          <h1 className="text-xl font-bold">Configurações</h1>
        </header>

        <main className="mx-auto max-w-6xl space-y-8 px-5 py-8 sm:px-8 sm:py-10">
          {erro && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {erro}
            </p>
          )}

          <section className="rounded-2xl border border-[#dfe5d7] bg-white p-6">
            <div className="mb-5">
              <h2 className="text-lg font-bold">Bloqueio por mensalidade vencida</h2>
              <p className="mt-1 text-sm text-gray-500">
                Impede o registro de treinos quando uma mensalidade estiver vencida por mais do que o prazo definido.
              </p>
            </div>
            {carregando ? (
              <p className="text-sm text-gray-500">Carregando configurações...</p>
            ) : (
              <form onSubmit={salvarConfiguracoes} className="flex flex-wrap items-end gap-3">
                <div className="w-full sm:w-64">
                  <label htmlFor="dias-atraso-bloqueio" className="mb-2 block text-sm font-semibold">
                    Dias de atraso permitidos
                  </label>
                  <input
                    id="dias-atraso-bloqueio"
                    type="number"
                    min="0"
                    max="2147483647"
                    step="1"
                    required
                    value={diasAtrasoBloqueio}
                    onChange={(event) => setDiasAtrasoBloqueio(event.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#a6ee1f]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={salvando || diasAtrasoBloqueio === ""}
                  className="rounded-xl bg-[#a6ee1f] px-5 py-3 text-sm font-bold transition hover:bg-[#95d91b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {salvando ? "Salvando..." : "Salvar configurações"}
                </button>
              </form>
            )}
            {mensagem && (
              <p role="status" className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
                {mensagem}
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
