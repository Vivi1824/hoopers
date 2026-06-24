import React from 'react';

function StatusMessage({ title, text }) {
  return (
    <div className="status-message">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default StatusMessage;
