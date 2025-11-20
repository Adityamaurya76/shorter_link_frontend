import { useState } from 'react';
import './LinkForm.css';

const LinkForm = ({ onCreateSuccess, isLoading }) => {
  const [targetUrl, setTargetUrl] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [useCustomCode, setUseCustomCode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!targetUrl.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    try {
      new URL(targetUrl);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    try {
      const code = useCustomCode && shortCode.trim() ? shortCode.trim() : null;
      await onCreateSuccess(targetUrl, code);

      setTargetUrl('');
      setShortCode('');
      setUseCustomCode(false);
    } catch (err) {

      setError(err.response?.data?.message || 'Failed to create link');
    }
  };

  return (
    <div className="link-form-container">
      <h2>Create Short Link</h2>
      <form onSubmit={handleSubmit} className="link-form">
        <div className="form-group">
          <label htmlFor="targetUrl">Target URL *</label>
          <input type="url" id="targetUrl" value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} placeholder="enter Url" required disabled={isLoading}/>
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input type="checkbox" checked={useCustomCode} onChange={(e) => setUseCustomCode(e.target.checked)} disabled={isLoading} />
             Use custom short code (optional)
          </label>
        </div>

        {useCustomCode && (
          <div className="form-group">
            <label htmlFor="shortCode">Custom Short Code</label>
            <input type="text" id="shortCode" value={shortCode} onChange={(e) => setShortCode(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))} placeholder="my-custom-code" disabled={isLoading} pattern="[a-zA-Z0-9]+"/>
            <small>Only letters and numbers allowed</small>
          </div>
        )}
        {error && <div className="error-message">{error}</div>}
        <button type="submit" disabled={isLoading} className="submit-button">
          {isLoading ? 'Creating...' : 'Create Short Link'}
        </button>
      </form>
    </div>
  );
};

export default LinkForm;


