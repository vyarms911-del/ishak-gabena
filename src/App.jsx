import { StoreProvider } from "./store/ContextStore";
import Headers from "./components/Headers";
import Main from "./components/Main";
import Footer from "./components/Footer";

function App() {
  return (
    <StoreProvider>
      <Headers />
      <Main />
      <Footer />
    </StoreProvider>
  );
}

export default App;