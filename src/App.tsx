import { PortfolioProvider } from './contexts/PortfolioContext';
import { Dashboard } from './components/Dashboard';

function App() {
  return (
    <PortfolioProvider>
      <Dashboard />
    </PortfolioProvider>
  );
}

export default App;
