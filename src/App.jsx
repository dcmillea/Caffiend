import Layout from "./components/Layout";
import Hero from "./components/Hero";
import CoffeeForm from "./components/CoffeeForm"
import Stats from "./components/Stats";
import History from "./components/History";
import { UseAuth } from "./context/AuthContext";

function App() {

  const {globalUser, isLoading, globalData} = UseAuth();
  const isAuthenticated = globalUser;
  const isData = globalData && Object.keys(globalData || {}).length > 0;

  const authenticatedContent = (
    <>
      <Stats />
      <History />
    </>
  )

  return (
    <Layout>
      <Hero />
      <CoffeeForm isAuthenticated={isAuthenticated}/>
      {(isAuthenticated && isLoading) && (<p>Loading...</p>)}
      {(isAuthenticated && isData) && (authenticatedContent)}
    </Layout>
  )
}

export default App
