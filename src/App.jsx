import { useState, useEffect } from 'react';
import LinkForm from './components/LinkForm';
import LinkList from './components/LinkList';
import { linkService } from './services/api';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isCreating, setIsCreating] = useState(false);
  const [baseUrl, setBaseUrl] = useState('');

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_API_URL;
    setBaseUrl(backendUrl.replace('/api', ''));
  }, []);

  const handleCreateLink = async (targetUrl, shortCode) => {
    setIsCreating(true);
    try {
      await linkService.createLink(targetUrl, shortCode);
      setRefreshTrigger(prev => prev + 1);
    } catch (err) {
      throw err;
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔗 TinyLink</h1>
        <p>Create and manage your short links</p>
      </header>

      <main className="app-main">
        <div className="container">
          <LinkForm onCreateSuccess={handleCreateLink} isLoading={isCreating}/>
          <LinkList refreshTrigger={refreshTrigger} baseUrl={baseUrl}/>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2024 TinyLink - URL Shortener Service</p>
      </footer>
    </div>
  );
}

export default App;
