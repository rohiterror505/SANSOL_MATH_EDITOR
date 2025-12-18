import React, { useState } from "react";

const LinkModal = ({ onInsert, onClose }) => {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [openInNewTab, setOpenInNewTab] = useState(true);

  const handleInsert = () => {
    if (url.trim()) {
      onInsert(url, text || url);
      onClose();
    }
  };

  const commonDomains = [
    { name: "Google", url: "https://google.com" },
    { name: "GitHub", url: "https://github.com" },
    { name: "Wikipedia", url: "https://wikipedia.org" },
    { name: "YouTube", url: "https://youtube.com" },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content link-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Insert Link</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="link-form">
          <div className="form-group">
            <label>Link Text (optional):</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Text to display"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>URL:</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="form-input"
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={openInNewTab}
                onChange={(e) => setOpenInNewTab(e.target.checked)}
              />
              Open in new tab
            </label>
          </div>

          <div className="quick-links">
            <p>Quick links:</p>
            <div className="quick-links-grid">
              {commonDomains.map((domain, index) => (
                <button
                  key={index}
                  className="quick-link-btn"
                  onClick={() => {
                    setUrl(domain.url);
                    if (!text) setText(domain.name);
                  }}
                >
                  {domain.name}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button
              className="btn btn-primary"
              onClick={handleInsert}
              disabled={!url.trim()}
            >
              Insert Link
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkModal;