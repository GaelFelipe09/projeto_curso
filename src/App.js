import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./componentes/Header";
import Main from "./componentes/Main";
import Footer from "./componentes/Footer";

import SobreCurso from "./componentes/SobreCurso";
import DisciplinaCurricular from "./componentes/DiciplinasCurricular";
import DisciplinasCurriculares from "./componentes/DisciplinasCurriculares";
import Equipe from "./componentes/Equipe";
import ListarDisciplinaTecnica from "./componentes/ListarDisciplinaTecnica";
import DisciplinasTecnicas from "./componentes/DisciplinasTecnicas";
import Erro from "./componentes/Erro";
import ListarDisciplinaCurricular from "./componentes/ListarDisciplinaCurricular";

function App() {  
  return (
    <BrowserRouter>
    <>
    <Header />
    <Routes>

      <Route path="*"element={<Erro />}/>
      <Route path="/"element={<Main />}/>
      <Route path="/sobreCurso"element={<SobreCurso />}/>
      <Route path="/disciplinaTecnicas"element={<DisciplinasTecnicas />}/>
      <Route path="/disciplinasCurriculares"element={<DisciplinasCurriculares />}/>
      <Route path="/equipe"element={<Equipe />}/>

      <Route path="disciplinaTecnica/:id"element={<ListarDisciplinaTecnica/>}/>
      <Route path="disciplinaCurricular/:id"element={<DisciplinaCurricular/>}/>

    </Routes>
    <Footer />
    </>
    </BrowserRouter> 
  )
}

export default App;

