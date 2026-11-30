import { useEffect, useState } from "react"
import api from "../../api/api.js"
import Aside from "../../components/Aside.jsx"

const formularioVazio = {
  nome_completo: "",
  CPF: "",
  email: "",
  telefone: "",
  senha: "",
  altura: "",
  peso: "",
  problemas_saude: "",
}

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#a6ee1f]"

function formatarData(data) {
  if (!data) return "—"
  const dataValida = data instanceof Date ? data : new Date(data)
  return Number.isNaN(dataValida.getTime())
    ? "—"
    : dataValida.toLocaleDateString("pt-BR", { timeZone: "UTC" })
}

function formatarMes(data) {
  if (!data) return "—"
  const [ano, mes] = String(data).slice(0, 7).split("-").map(Number)
  if (!ano || !mes) return "—"

  return new Date(Date.UTC(ano, mes - 1, 1)).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

function formatarValor(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

export default function AlunosAdmin({ user, setUser }) {
  const [alunos, setAlunos] = useState([])
  const [busca, setBusca] = useState("")
  const [pagina, setPagina] = useState(1)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")
  const [versaoLista, setVersaoLista] = useState(0)
  const [cadastroAberto, setCadastroAberto] = useState(false)
  const [formulario, setFormulario] = useState(formularioVazio)
  const [salvando, setSalvando] = useState(false)
  const [erroCadastro, setErroCadastro] = useState("")
  const [mensagem, setMensagem] = useState("")
  const [alunoFinanceiro, setAlunoFinanceiro] = useState(null)
  const [mensalidades, setMensalidades] = useState([])
  const [carregandoMensalidades, setCarregandoMensalidades] = useState(false)
  const [erroMensalidades, setErroMensalidades] = useState("")
  const [paginaMensalidades, setPaginaMensalidades] = useState(1)
  const [excluindoCPF, setExcluindoCPF] = useState(null)
  const limite = 10
  const limiteMensalidades = 5

  useEffect(() => {
    let ativo = true

    async function carregarAlunos() {
      try {
        const { data } = await api.get("/alunos")
        if (ativo) {
          setAlunos(data)
          setErro("")
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.response?.data?.error || "Não foi possível carregar os alunos.",
          )
        }
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregarAlunos()
    return () => {
      ativo = false
    }
  }, [versaoLista])

  useEffect(() => {
    if (!alunoFinanceiro) return

    let ativo = true
    async function carregarMensalidades() {
      try {
        const { data } = await api.get("/mensalidades/alunos")
        if (ativo) {
          setMensalidades(
            data.filter(
              (mensalidade) =>
                mensalidade.CPF === alunoFinanceiro.CPF &&
                mensalidade.data_geracao,
            ),
          )
        }
      } catch (error) {
        if (ativo) {
          setErroMensalidades(
            error.response?.data?.error ||
              "Não foi possível carregar as mensalidades deste aluno.",
          )
        }
      } finally {
        if (ativo) setCarregandoMensalidades(false)
      }
    }

    carregarMensalidades()
    return () => {
      ativo = false
    }
  }, [alunoFinanceiro])

  function alterarFormulario(event) {
    const { name, value } = event.target
    const valor = ["CPF", "telefone"].includes(name)
      ? value.replace(/\D/g, "")
      : value

    setFormulario((atual) => ({ ...atual, [name]: valor }))
  }

  async function cadastrarAluno(event) {
    event.preventDefault()
    setErroCadastro("")
    setSalvando(true)

    try {
      await api.post("/alunos/admin/cadastro", formulario)
      setFormulario(formularioVazio)
      setCadastroAberto(false)
      setMensagem("Aluno cadastrado com sucesso.")
      setBusca("")
      setPagina(1)
      setCarregando(true)
      setVersaoLista((atual) => atual + 1)
    } catch (error) {
      setErroCadastro(
        error.response?.data?.error || "Não foi possível cadastrar o aluno.",
      )
    } finally {
      setSalvando(false)
    }
  }

  function abrirMensalidades(aluno) {
    setMensalidades([])
    setPaginaMensalidades(1)
    setErroMensalidades("")
    setCarregandoMensalidades(true)
    setAlunoFinanceiro(aluno)
  }

  async function excluirAluno(aluno) {
    const confirmado = window.confirm(
      `Excluir permanentemente o aluno ${aluno.nome_completo} e seus registros relacionados?`,
    )
    if (!confirmado) return

    setExcluindoCPF(aluno.CPF)
    setErro("")
    setMensagem("")
    try {
      await api.delete("/alunos", {
        params: { CPF: aluno.CPF },
      })
      setAlunos((atuais) => atuais.filter((item) => item.CPF !== aluno.CPF))
      setMensagem("Aluno excluído com sucesso.")
      if (alunoFinanceiro?.CPF === aluno.CPF) setAlunoFinanceiro(null)
    } catch (error) {
      setErro(
        error.response?.data?.error || "Não foi possível excluir o aluno.",
      )
    } finally {
      setExcluindoCPF(null)
    }
  }

  const termo = busca.trim().toLocaleLowerCase("pt-BR")
  const filtrados = alunos.filter((aluno) =>
    [aluno.nome_completo, aluno.CPF, aluno.email].some((valor) =>
      valor?.toLocaleLowerCase("pt-BR").includes(termo),
    ),
  )
  const totalPaginas = Math.ceil(filtrados.length / limite)
  const paginaAtual = Math.min(pagina, Math.max(totalPaginas, 1))
  const alunosPaginados = filtrados.slice(
    (paginaAtual - 1) * limite,
    paginaAtual * limite,
  )
  const totalPaginasMensalidades = Math.ceil(
    mensalidades.length / limiteMensalidades,
  )
  const paginaMensalidadesAtual = Math.min(
    paginaMensalidades,
    Math.max(totalPaginasMensalidades, 1),
  )
  const mensalidadesPaginadas = mensalidades.slice(
    (paginaMensalidadesAtual - 1) * limiteMensalidades,
    paginaMensalidadesAtual * limiteMensalidades,
  )

  return (
    <div className="flex min-h-screen bg-[#f3f5ef] pb-20 text-[#111310] md:pb-0">
      <Aside user={user} setUser={setUser} />
      <main className="min-w-0 flex-1 px-6 py-10 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Alunos</h1>
              <p className="mt-1 text-sm text-[#111310]/50">
                {carregando
                  ? "Carregando..."
                  : `${filtrados.length} de ${alunos.length} alunos`}
              </p>
            </div>
            <div className="flex w-full flex-wrap justify-end gap-3 md:w-auto">
              <input
                type="search"
                value={busca}
                onChange={(event) => {
                  setBusca(event.target.value)
                  setPagina(1)
                }}
                placeholder="Buscar por nome, CPF ou e-mail"
                className="w-full max-w-sm rounded-xl border border-transparent bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-[#a6ee1f]"
              />
              <button
                type="button"
                onClick={() => {
                  setErroCadastro("")
                  setMensagem("")
                  setCadastroAberto(true)
                }}
                className="rounded-xl bg-[#a6ee1f] px-5 py-3 text-sm font-bold transition hover:bg-[#91d719]"
              >
                Cadastrar aluno
              </button>
            </div>
          </div>

          {mensagem && (
            <p role="status" className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
              {mensagem}
            </p>
          )}
          {erro && (
            <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {erro}
            </p>
          )}
          {!carregando && !erro && filtrados.length === 0 && (
            <p className="mt-8 rounded-xl bg-white px-4 py-10 text-center text-sm text-[#111310]/50 shadow-sm">
              Nenhum aluno encontrado.
            </p>
          )}

          {alunosPaginados.length > 0 && (
            <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#111310]/10 text-[11px] font-bold uppercase tracking-widest text-[#111310]/50">
                    <th className="px-5 py-4">Nome</th>
                    <th className="px-5 py-4">CPF</th>
                    <th className="px-5 py-4">E-mail</th>
                    <th className="px-5 py-4">Telefone</th>
                    <th className="px-5 py-4">Cadastro</th>
                    <th className="px-5 py-4">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {alunosPaginados.map((aluno) => (
                    <tr key={aluno.CPF} className="border-b border-gray-100 last:border-0">
                      <td className="px-5 py-4 font-medium">{aluno.nome_completo}</td>
                      <td className="px-5 py-4">{aluno.CPF}</td>
                      <td className="px-5 py-4">{aluno.email}</td>
                      <td className="px-5 py-4">{aluno.telefone}</td>
                      <td className="px-5 py-4">{formatarData(aluno.data_criacao)}</td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => abrirMensalidades(aluno)}
                            className="whitespace-nowrap rounded-lg border border-[#111310]/15 px-3 py-2 text-xs font-bold hover:bg-gray-100"
                          >
                            Mensalidades
                          </button>
                          <button
                            type="button"
                            onClick={() => excluirAluno(aluno)}
                            disabled={excluindoCPF === aluno.CPF}
                            className="whitespace-nowrap rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {excluindoCPF === aluno.CPF
                              ? "Excluindo..."
                              : "Excluir"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!carregando && !erro && totalPaginas > 1 && (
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

      {cadastroAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cadastro-aluno-titulo"
            className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="cadastro-aluno-titulo" className="text-2xl font-bold">
                  Cadastrar aluno
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Preencha os dados para criar o acesso do aluno.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCadastroAberto(false)}
                className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100"
                aria-label="Fechar cadastro"
              >
                ×
              </button>
            </div>

            <form onSubmit={cadastrarAluno} className="space-y-4">
              <label className="block text-sm font-semibold">
                Nome completo
                <input
                  name="nome_completo"
                  autoComplete="name"
                  maxLength={40}
                  required
                  value={formulario.nome_completo}
                  onChange={alterarFormulario}
                  className={`${inputClass} mt-1 font-normal`}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  CPF
                  <input
                    name="CPF"
                    inputMode="numeric"
                    minLength={11}
                    maxLength={11}
                    required
                    value={formulario.CPF}
                    onChange={alterarFormulario}
                    className={`${inputClass} mt-1 font-normal`}
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Telefone
                  <input
                    name="telefone"
                    inputMode="numeric"
                    maxLength={11}
                    required
                    value={formulario.telefone}
                    onChange={alterarFormulario}
                    className={`${inputClass} mt-1 font-normal`}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  E-mail
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={35}
                    required
                    value={formulario.email}
                    onChange={alterarFormulario}
                    className={`${inputClass} mt-1 font-normal`}
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Senha inicial
                  <input
                    name="senha"
                    type="password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={formulario.senha}
                    onChange={alterarFormulario}
                    className={`${inputClass} mt-1 font-normal`}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Altura (m)
                  <input
                    name="altura"
                    type="number"
                    step="0.01"
                    min="0"
                    max="999.99"
                    required
                    value={formulario.altura}
                    onChange={alterarFormulario}
                    className={`${inputClass} mt-1 font-normal`}
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Peso (kg)
                  <input
                    name="peso"
                    type="number"
                    step="0.01"
                    min="0"
                    max="999.99"
                    required
                    value={formulario.peso}
                    onChange={alterarFormulario}
                    className={`${inputClass} mt-1 font-normal`}
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold">
                Problemas de saúde (opcional)
                <input
                  name="problemas_saude"
                  maxLength={50}
                  value={formulario.problemas_saude}
                  onChange={alterarFormulario}
                  className={`${inputClass} mt-1 font-normal`}
                />
              </label>

              {erroCadastro && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {erroCadastro}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCadastroAberto(false)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="rounded-lg bg-[#a6ee1f] px-5 py-2 text-sm font-bold hover:bg-[#91d719] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {salvando ? "Cadastrando..." : "Cadastrar aluno"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {alunoFinanceiro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mensalidades-aluno-titulo"
            className="my-auto max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="mensalidades-aluno-titulo" className="text-2xl font-bold">
                  Mensalidades
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Aluno: {alunoFinanceiro.nome_completo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAlunoFinanceiro(null)}
                className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100"
                aria-label="Fechar mensalidades"
              >
                ×
              </button>
            </div>

            {erroMensalidades && (
              <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {erroMensalidades}
              </p>
            )}
            {carregandoMensalidades ? (
              <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                Carregando mensalidades...
              </p>
            ) : !erroMensalidades && mensalidades.length === 0 ? (
              <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                Nenhuma mensalidade registrada para este aluno.
              </p>
            ) : (
              <>
                <div className="overflow-x-auto rounded-xl border border-gray-100">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
                        <th className="px-4 py-3">Mês</th>
                        <th className="px-4 py-3">Plano</th>
                        <th className="px-4 py-3">Valor</th>
                        <th className="px-4 py-3">Vencimento</th>
                        <th className="px-4 py-3">Pagamento</th>
                        <th className="px-4 py-3">Situação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mensalidadesPaginadas.map((mensalidade) => (
                        <tr
                          key={`${mensalidade.data_geracao}-${mensalidade.id_plano}`}
                          className="border-b border-gray-100 last:border-0"
                        >
                          <td className="px-4 py-3 capitalize">
                            {formatarMes(mensalidade.data_geracao)}
                          </td>
                          <td className="px-4 py-3">{mensalidade.plano || "—"}</td>
                          <td className="px-4 py-3">
                            {formatarValor(mensalidade.valor)}
                          </td>
                          <td className="px-4 py-3">
                            {formatarData(mensalidade.vencimento)}
                          </td>
                          <td className="px-4 py-3">
                            {formatarData(mensalidade.data_pagamento)}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                mensalidade.status === "paga"
                                  ? "bg-green-50 text-green-700"
                                  : mensalidade.status === "atrasada"
                                    ? "bg-red-50 text-red-700"
                                    : mensalidade.status === "cancelada"
                                      ? "bg-gray-100 text-gray-600"
                                      : "bg-amber-50 text-amber-700"
                              }`}
                            >
                              {mensalidade.status === "paga"
                                ? "Paga"
                                : mensalidade.status === "atrasada"
                                  ? "Atrasada"
                                  : mensalidade.status === "cancelada"
                                    ? "Cancelada"
                                    : "Pendente"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalPaginasMensalidades > 1 && (
                  <div className="mt-5 flex items-center justify-end gap-3">
                    <span className="text-sm text-[#111310]/60">
                      Página {paginaMensalidadesAtual} de {totalPaginasMensalidades}
                    </span>
                    <button
                      type="button"
                      disabled={paginaMensalidadesAtual <= 1}
                      onClick={() => setPaginaMensalidades((atual) => atual - 1)}
                      className="rounded-xl border border-[#111310]/10 px-4 py-2 text-sm font-semibold hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Anterior
                    </button>
                    <button
                      type="button"
                      disabled={paginaMensalidadesAtual >= totalPaginasMensalidades}
                      onClick={() => setPaginaMensalidades((atual) => atual + 1)}
                      className="rounded-xl border border-[#111310]/10 px-4 py-2 text-sm font-semibold hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Próxima
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
