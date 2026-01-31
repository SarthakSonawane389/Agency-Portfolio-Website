import Layout from './assets/components/layout/Layout';
import About from './assets/pages/About';
import Projects from './assets/pages/Projects';
import Home from './assets/pages/Home';
import { BrowserRouter,Route,Routes} from 'react-router-dom';
function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/projects" element={<Projects/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default App;