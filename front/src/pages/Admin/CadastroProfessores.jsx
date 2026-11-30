import { useEffect, useState } from "react"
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
  const [professores, setProfessores] = useState([])
  const [busca, setBusca] = useState("")
  const [pagina, setPagina] = useState(1)
  const [carregando, setCarregando] = useState(true)
  const [erroLista, setErroLista] = useState("")
  const [modoCadastro, setModoCadastro] = useState(false)
  const [versaoLista, setVersaoLista] = useState(0)
  const [salvando, setSalvando] = useState(false)
  const [mensagem, setMensagem] = useState(null)
  const [excluindoCPF, setExcluindoCPF] = useState(null)
  const limite = 10

  useEffect(() => {
    let ativo = true

    async function carregarProfessores() {
      try {
        const { data } = await api.get("/professores")
        if (ativo) {
          setProfessores(data)
          setErroLista("")
        }
      } catch (error) {
        if (ativo) {
          setErroLista(
            error.response?.data?.error ||
              "Não foi possível carregar os professores.",
          )
        }
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregarProfessores()
    return () => {
      ativo = false
    }
  }, [versaoLista])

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
      setBusca("")
      setPagina(1)
      setModoCadastro(false)
      setVersaoLista((atual) => atual + 1)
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

  async function excluirProfessor(professor) {
    const confirmado = window.confirm(
      `Deseja excluir permanentemente o professor ${professor.nome_completo}?`,
    )
    if (!confirmado) return

    setExcluindoCPF(professor.CPF)
    setMensagem(null)
    try {
      await api.delete("/professores", {
        params: { CPF: professor.CPF },
      })
      setProfessores((atuais) =>
        atuais.filter((item) => item.CPF !== professor.CPF),
      )
      setMensagem({
        tipo: "sucesso",
        texto: "Professor excluído com sucesso.",
      })
    } catch (error) {
      setMensagem({
        tipo: "erro",
        texto:
          error.response?.data?.error || "Não foi possível excluir o professor.",
      })
    } finally {
      setExcluindoCPF(null)
    }
  }

  const termo = busca.trim().toLocaleLowerCase("pt-BR")
  const filtrados = professores.filter((professor) =>
    [
      professor.nome_completo,
      professor.CPF,
      professor.email,
      professor.especializacao,
    ].some((valor) => valor?.toLocaleLowerCase("pt-BR").includes(termo)),
  )
  const totalPaginas = Math.ceil(filtrados.length / limite)
  const paginaAtual = Math.min(pagina, Math.max(totalPaginas, 1))
  const professoresPaginados = filtrados.slice(
    (paginaAtual - 1) * limite,
    paginaAtual * limite,
  )

  return (
    <div className="flex min-h-screen bg-[#f3f5ef] pb-20 text-[#111310] md:pb-0">
      <Aside user={user} setUser={setUser} />

      <main className="min-w-0 flex-1 px-6 py-10 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold">Professores</h1>
                <p className="mt-2 text-sm text-[#111310]/60">
                  {carregando
                    ? "Carregando..."
                    : `${filtrados.length} de ${professores.length} professores`}
                </p>
              </div>
              <div className="flex w-full flex-wrap gap-3 md:w-auto">
                <input
                  type="search"
                  value={busca}
                  onChange={(event) => {
                    setBusca(event.target.value)
                    setPagina(1)
                  }}
                  placeholder="Buscar por nome, CPF, e-mail ou especialização"
                  className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#a6ee1f] md:w-80"
                />
                <button
                  type="button"
                  onClick={() => {
                    setMensagem(null)
                    setModoCadastro(true)
                  }}
                  className="rounded-xl bg-[#a6ee1f] px-5 py-3 text-sm font-bold transition hover:bg-[#95d91b]"
                >
                  Cadastrar professor
                </button>
              </div>
            </div>

            {mensagem && (
              <p
                role={mensagem.tipo === "erro" ? "alert" : "status"}
                className={`mt-6 rounded-xl px-4 py-3 text-sm ${
                  mensagem.tipo === "erro"
                    ? "bg-red-50 text-red-700"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {mensagem.texto}
              </p>
            )}
            {erroLista && (
              <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {erroLista}
              </p>
            )}

            {!carregando && !erroLista && filtrados.length === 0 && (
              <p className="mt-8 rounded-xl bg-white px-4 py-10 text-center text-sm text-[#111310]/50 shadow-sm">
                Nenhum professor encontrado.
              </p>
            )}

            {professoresPaginados.length > 0 && (
              <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#111310]/10 text-[11px] font-bold uppercase tracking-widest text-[#111310]/50">
                      <th className="px-5 py-4">Nome</th>
                      <th className="px-5 py-4">CPF</th>
                      <th className="px-5 py-4">E-mail</th>
                      <th className="px-5 py-4">Telefone</th>
                      <th className="px-5 py-4">Especialização</th>
                      <th className="px-5 py-4">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {professoresPaginados.map((professor) => (
                      <tr key={professor.CPF} className="border-b border-gray-100 last:border-0">
                        <td className="px-5 py-4 font-medium">{professor.nome_completo}</td>
                        <td className="px-5 py-4">{professor.CPF}</td>
                        <td className="px-5 py-4">{professor.email}</td>
                        <td className="px-5 py-4">{professor.telefone}</td>
                        <td className="px-5 py-4">{professor.especializacao}</td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => excluirProfessor(professor)}
                            disabled={excluindoCPF === professor.CPF}
                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {excluindoCPF === professor.CPF
                              ? "Excluindo..."
                              : "Excluir"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!carregando && !erroLista && totalPaginas > 1 && (
              <div className="mt-5 flex items-center justify-end gap-3">
                <span className="text-sm text-[#111310]/60">
                  Página {paginaAtual} de {totalPaginas}
                </span>
                <button
                  type="button"
                  disabled={paginaAtual <= 1}
                  onClick={() => setPagina((atual) => atual - 1)}
                  className="rounded-xl border border-[#111310]/10 px-4 py-2 text-sm font-semibold hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  disabled={paginaAtual >= totalPaginas}
                  onClick={() => setPagina((atual) => atual + 1)}
                  className="rounded-xl border border-[#111310]/10 px-4 py-2 text-sm font-semibold hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Próxima
                </button>
              </div>
            )}
          </div>
      </main>

      {modoCadastro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cadastro-professor-titulo"
            className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 id="cadastro-professor-titulo" className="text-2xl font-bold">
                Cadastrar professor
              </h2>
              <p className="mt-1 text-sm text-[#111310]/60">
                Preencha os dados e defina uma senha inicial para o acesso do professor.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setModoCadastro(false)}
              className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100"
              aria-label="Fechar cadastro"
            >
              ×
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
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
        </div>
      )}
    </div>
  )
}
