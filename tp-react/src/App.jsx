import Navbar from './components/Navbar/Navbar';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';


// Se definen los datos que le pasamos a caada componente.
const nombreSitio = 'CAMME STORE';
const links = ['Inicio', 'Productos', 'Contacto'];

const tituloMain = 'Nuestros Productos';
const descripcionMain = 'Encontrá lo mejor en tecnología al mejor precio.';
const productos = [
  { nombre: 'Notebook', precio: '$800.000' },
  { nombre: 'Mouse', precio: '$20.000' },
  { nombre: 'Teclado', precio: '$35.000' },
];

const textoFooter = 'Todos los derechos reservados.';
const anioFooter = '2026';


// se renderizan los 3 componentes. 
function App() {
  return (
    <>
      <Navbar
        titulo={nombreSitio}
        links={links}
      />

      <Main
        titulo={tituloMain}
        descripcion={descripcionMain}
        items={productos}
      />

      <Footer
        texto={textoFooter}
        anio={anioFooter}
      />
    </>
  );
}

export default App;