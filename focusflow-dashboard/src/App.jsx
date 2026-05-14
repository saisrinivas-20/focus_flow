import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './styles/app.css';

function App() {
  const [route, setRoute] = useState('login');

  return (
    <AppProvider>
      <div className="app">
        {route === 'dashboard' && <Dashboard setRoute={setRoute} />}
        {route === 'login' && <Login setRoute={setRoute} />}
        {route === 'signup' && <Signup setRoute={setRoute} />}
      </div>
    </AppProvider>
  );
}

export default App;
