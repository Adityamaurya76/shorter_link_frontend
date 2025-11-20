import { useState, useEffect } from 'react';
import LinkItem from './LinkItem';
import { linkService } from '../services/api';
import './LinkList.css';

const LinkList = ({ refreshTrigger, baseUrl }) => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  const fetchLinks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await linkService.getAllLinks(searchTerm);
      setLinks(response.data || []);
    } catch (err) {
      setError('Failed to fetch links');
      console.error('Error fetching links:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, [searchTerm, refreshTrigger]);

  const handleDelete = async (code) => {
    try {
      await linkService.deleteLink(code);
      setLinks(links.filter(link => link.shortCode !== code));
    } catch (err) {
      throw err;
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="link-list-container">
      <div className="link-list-header">
        <h2>Your Short Links</h2>
        <div className="search-container">
          <input type="text" placeholder="Search by code or URL..." value={searchTerm} onChange={handleSearch} className="search-input"/>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading links...</div>
      ) : links.length === 0 ? (
        <div className="empty-state">
          {searchTerm ? (
            <p>No links found matching "{searchTerm}"</p>
          ) : (
            <p>No links created yet. Create your first short link above!</p>
          )}
        </div>
      ) : (
        <div className="links-grid">
          {links.map((link) => (
            <LinkItem key={link._id || link.shortCode} link={link} onDelete={handleDelete} baseUrl={baseUrl}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default LinkList;


