import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from './api/api.js'
import Protected from './components/Protected.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login.jsx'
import EsqueceuSenha from './pages/EsqueceuSenha.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Home from './pages/Home.jsx'
import Alunos from './pages/Professor/Alunos.jsx'
import AlunosAdmin from './pages/Admin/Alunos.jsx'
import Planos from './pages/Professor/Planos.jsx'
import Exercicios from './pages/Professor/Exercicios.jsx'
import MeusDados from './pages/Aluno/MeusDados.jsx'
import FichaDeTreino from './pages/Aluno/FichaDeTreino.jsx'
import RegistrosDeTreino from './pages/Aluno/RegistrosDeTreino.jsx'
import HistoricoDeTreino from './pages/Aluno/HistoricoDeTreino.jsx'
import Progresso from './pages/Aluno/Progresso.jsx'
import Mensalidade from './pages/Aluno/Mensalidade.jsx'
import MeuPlano from './pages/Aluno/MeuPlano.jsx'
import Relatorios from './pages/Admin/Relatorios.jsx'
import Configuracoes from './pages/Admin/Configuracoes.jsx'
import CadastroProfessores from './pages/Admin/CadastroProfessores.jsx'

export default function App() {
    const [user, setUser] = useState(undefined)

    useEffect(() => {
        api.get("/auth/me")
            .then((res) => setUser(res.data.user))
            .catch(() => setUser(null))
    }, [])

    if (user === undefined) return null

    const isAuth = !!user

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <Protected
                            children={<Home user={user} setUser={setUser} />}
                            condition={isAuth}
                            redirectTo="/login"
                        />
                    }
                />

                <Route
                    path="/cadastro"
                    element={<Protected children={<Cadastro />} condition={!isAuth} />}
                />

                <Route
                    path="/login"
                    element={
                        <Protected
                            children={<Login setUser={setUser} />}
                            condition={!isAuth}
                        />
                    }
                />

                <Route
                    path="/esqueci-senha"
                    element={
                        <Protected
                            children={<EsqueceuSenha/>}
                            condition={!isAuth}
                            redirectTo="/"
                        />
                    }
                />

                <Route
                    path="/professor/alunos"
                    element={
                        <Protected
                            children={<Alunos user={user} setUser={setUser} />}
                            condition={isAuth && ["professor", "admin"].includes(user.role)}
                        />
                    }
                />

                <Route
                    path="/professor/planos"
                    element={
                        <Protected
                            children={<Planos user={user} setUser={setUser} />}
                            condition={isAuth && ["professor", "admin"].includes(user.role)}
                        />
                    }
                />

                <Route
                    path="/professor/exercicios"
                    element={
                        <Protected
                            children={<Exercicios user={user} setUser={setUser} />}
                            condition={isAuth && ["professor", "admin"].includes(user.role)}
                        />
                    }
                />

                <Route
                    path="/admin/alunos"
                    element={
                        <Protected
                            children={<AlunosAdmin user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "admin"}
                        />
                    }
                />

                <Route
                    path="/admin/relatorios"
                    element={
                        <Protected
                            children={<Relatorios user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "admin"}
                        />
                    }
                />

                <Route
                    path="/admin/configuracoes"
                    element={
                        <Protected
                            children={<Configuracoes user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "admin"}
                        />
                    }
                />

                <Route
                    path="/admin/professores"
                    element={
                        <Protected
                            children={<CadastroProfessores user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "admin"}
                        />
                    }
                />

                <Route
                    path="/aluno/meus-dados"
                    element={
                        <Protected
                            children={<MeusDados user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route
                    path="/aluno/ficha-de-treino"
                    element={
                        <Protected
                            children={<FichaDeTreino user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route
                    path="/aluno/registros-de-treino"
                    element={
                        <Protected
                            children={<RegistrosDeTreino user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route
                    path="/aluno/historico-de-treino"
                    element={
                        <Protected
                            children={<HistoricoDeTreino user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route
                    path="/aluno/progresso"
                    element={
                        <Protected
                            children={<Progresso user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route
                    path="/aluno/mensalidade"
                    element={
                        <Protected
                            children={<Mensalidade user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route
                    path="/aluno/plano"
                    element={
                        <Protected
                            children={<MeuPlano user={user} setUser={setUser} />}
                            condition={isAuth && user.role === "aluno"}
                        />
                    }
                />

                <Route path="*" element={<NotFound user={user} />} />
            </Routes>
        </BrowserRouter>
    )
}
