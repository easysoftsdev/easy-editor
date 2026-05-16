import React, { useState } from 'react';
import { RichTextEditor } from '../components/RichTextEditor';

export const Demo: React.FC = () => {
  const [content, setContent] = useState('<p>Welcome to <strong>My Rich Text Editor</strong>! Try editing this content.</p>');
  const [htmlOutput, setHtmlOutput] = useState(content);
  const [isEditable, setIsEditable] = useState(true);

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    setHtmlOutput(newContent);
  };

  const clearContent = () => {
    setContent('<p>New empty content...</p>');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px' }}>📝 Rich Text Editor Demo</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => setIsEditable(!isEditable)}
          style={{
            padding: '8px 16px',
            background: isEditable ? '#ef4444' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          {isEditable ? 'Disable Editing' : 'Enable Editing'}
        </button>
        <button
          onClick={clearContent}
          style={{
            padding: '8px 16px',
            background: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Clear Content
        </button>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <RichTextEditor
          content={content}
          onChange={handleContentChange}
          placeholder="Start writing your content here..."
          editable={isEditable}
          onFocus={() => console.log('Editor focused')}
          onBlur={() => console.log('Editor blurred')}
        />
      </div>

      <div style={{ background: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
        <h3>📄 HTML Output:</h3>
        <pre style={{
          background: '#1e293b',
          color: '#e2e8f0',
          padding: '12px',
          borderRadius: '6px',
          overflow: 'auto',
          fontSize: '12px'
        }}>
          {htmlOutput}
        </pre>
      </div>

      <div style={{ marginTop: '20px', background: '#f0fdf4', padding: '16px', borderRadius: '8px' }}>
        <h3>👁️ Preview:</h3>
        <div dangerouslySetInnerHTML={{ __html: htmlOutput }} />
      </div>
    </div>
  );
};