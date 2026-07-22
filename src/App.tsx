import { Header } from "./components/Header/Header";
import { Configurator } from "./components/Configurator/Configurator";
import { Footer } from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Configurator />
      </main>
      <Footer />
    </>
  );
}

export default App;
