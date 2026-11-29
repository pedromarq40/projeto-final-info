import { useState } from "react";
import Aside from "../../components/Aside.jsx";
import useRegistrosDeTreino from "../../hooks/useRegistrosDeTreino.js";
import {
  formatarDataTreino,
  formatarDuracao,
  duracaoEmSegundos,
} from "../../utils/treinos.js";

export default function HistoricoDeTreino({ user, setUser }) {
  const { registros, carregando, erro } = useRegistrosDeTreino();
  const [paginaAtual, setPaginaAtual] = useState(1);
  const itensPorPagina = 10;
  const [busca, setBusca] = useState("");
  const [dataInicial, setDataInicial] = useState("");
  const [dataFinal, setDataFinal] = useState("");

  const registrosFiltrados = registros.filter((registro) => {
    const data = String(registro.data_registro).slice(0, 10);

    const correspondeBusca =
      busca.trim() === "" ||
      registro.exercicios.some((exercicio) =>
        exercicio.exercicio.toLowerCase().includes(busca.toLowerCase().trim()),
      );

    const correspondeDataInicial = dataInicial === "" || data >= dataInicial;

    const correspondeDataFinal = dataFinal === "" || data <= dataFinal;

    return correspondeBusca && correspondeDataInicial && correspondeDataFinal;
  });

  const totalPaginas = Math.ceil(registrosFiltrados.length / itensPorPagina);

  const registrosPaginados = registrosFiltrados.slice(
    (paginaAtual - 1) * itensPorPagina,
    paginaAtual * itensPorPagina,
  );
  return (
    <div className="flex min-h-screen bg-[#f3f5ef] pb-20 text-[#111310] md:pb-0">
      <Aside user={user} setUser={setUser} />

      <main className="min-w-0 flex-1 px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold">Histórico de treino</h1>
          <p className="mt-2 text-sm text-[#111310]/60">
            Consulte seus treinos registrados e os exercícios realizados.
          </p>
          <div className="mt-6 grid gap-4 rounded-2xl bg-white p-5 shadow-sm sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Buscar exercício
              </label>
              <input
                type="text"
                placeholder="Nome do exercício..."
                value={busca}
                onChange={(e) => {
                  setBusca(e.target.value);
                  setPaginaAtual(1);
                }}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Data inicial
              </label>
              <input
                type="date"
                value={dataInicial}
                onChange={(e) => {
                  setDataInicial(e.target.value);
                  setPaginaAtual(1);
                }}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Data final
              </label>
              <input
                type="date"
                value={dataFinal}
                onChange={(e) => {
                  setDataFinal(e.target.value);
                  setPaginaAtual(1);
                }}
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>
          {erro && (
            <p
              role="alert"
              className="mt-8 rounded-xl bg-red-50 p-5 text-red-700"
            >
              {erro}
            </p>
          )}

          {carregando ? (
            <p className="mt-8 text-gray-500">Carregando histórico...</p>
          ) : erro ? null : registrosFiltrados.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-white p-6 text-gray-500 shadow-sm">
              Nenhum treino encontrado.
            </p>
          ) : (
            <div className="mt-8 space-y-5">
              {registrosPaginados.map((registro) => (
                <article
                  key={registro.id_registro}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
                    <div>
                      <h2 className="text-lg font-bold">
                        Treino de {formatarDataTreino(registro.data_registro)}
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        {String(registro.data_registro).slice(11, 19)}
                      </p>
                    </div>
                    <p className="rounded-full bg-[#f3f5ef] px-3 py-1 text-sm font-semibold text-[#5a8a0f]">
                      {formatarDuracao(duracaoEmSegundos(registro.duracao))}
                    </p>
                  </div>

                  {registro.exercicios.length === 0 ? (
                    <p className="mt-4 text-sm text-gray-500">
                      Nenhum exercício associado a este treino.
                    </p>
                  ) : (
                    <ol className="mt-4 space-y-3">
                      {registro.exercicios.map((exercicio) => (
                        <li
                          key={exercicio.id_exercicio}
                          className="flex items-start gap-3 rounded-xl border border-gray-100 p-4"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e4f2cb] text-sm font-bold text-[#5a8a0f]">
                            {exercicio.ordem}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold">
                              {exercicio.exercicio}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                              {exercicio.carga} kg · {exercicio.series} séries ·{" "}
                              {exercicio.repeticoes} repetições
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-sm font-medium ${
                              exercicio.concluido
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            {exercicio.concluido
                              ? "Concluído"
                              : "Não concluído"}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </article>
              ))}

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={() => setPaginaAtual(paginaAtual - 1)}
                  disabled={paginaAtual === 1}
                  className="rounded-lg bg-[#a6ee1f] px-4 py-2 font-semibold disabled:opacity-50"
                >
                  Anterior
                </button>

                <span className="text-sm text-gray-500">
                  Página {paginaAtual} de {totalPaginas}
                </span>

                <button
                  onClick={() => setPaginaAtual(paginaAtual + 1)}
                  disabled={paginaAtual >= totalPaginas}
                  className="rounded-lg bg-[#a6ee1f] px-4 py-2 font-semibold disabled:opacity-50"
                >
                  Próxima
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
