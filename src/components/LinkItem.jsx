import { useState } from 'react';
import './LinkItem.css';

const LinkItem = ({ link, onDelete, baseUrl }) => {
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const shortUrl = `${baseUrl}/${link.shortCode}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(link.shortCode);
    } catch (err) {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="link-item">
      <div className="link-item-header">
        <div className="link-code">
          <strong>{link.shortCode}</strong>
        </div>
        <div className="link-actions">
          <button onClick={handleCopy} className="copy-button" title="Copy short URL">{copied ? '✓ Copied!' : '📋 Copy'}</button>
          <button onClick={() => setShowDeleteConfirm(true)} className="delete-button" disabled={isDeleting} title="Delete link">🗑️</button>
        </div>
      </div>

      <div className="link-urls">
        <div className="short-url">
          <span className="label">Short URL:</span>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
        </div>
        <div className="target-url">
          <span className="label">Target URL:</span>
          <a href={link.targetUrl} target="_blank" rel="noopener noreferrer">{link.targetUrl} </a>
        </div>
      </div>

      <div className="link-stats">
        <div className="stat-item">
          <span className="stat-label">Clicks:</span>
          <span className="stat-value">{link.clicks || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Created:</span>
          <span className="stat-value">{formatDate(link.createdAt)}</span>
        </div>
        {link.lastClicked && (
          <div className="stat-item">
            <span className="stat-label">Last clicked:</span>
            <span className="stat-value">{formatDate(link.lastClicked)}</span>
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="delete-confirm">
          <p>Are you sure you want to delete this link?</p>
          <div className="delete-confirm-actions">
            <button onClick={handleDelete} className="confirm-delete" disabled={isDeleting}> {isDeleting ? 'Deleting...' : 'Yes, Delete'}</button>
            <button onClick={() => setShowDeleteConfirm(false)} className="cancel-delete" disabled={isDeleting}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkItem;


