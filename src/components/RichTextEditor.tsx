import React, { useEffect, useCallback, useState, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { Table, TableRow, TableCell, TableHeader } from '@tiptap/extension-table';
import '../styles/global.css';

export interface RichTextEditorProps {
  content?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  editable?: boolean;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  content = '',
  onChange,
  placeholder = 'Write something...',
  editable = true,
  className = '',
  onFocus,
  onBlur,
}) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange?.(html);
    },
    onFocus: () => onFocus?.(),
    onBlur: () => onBlur?.(),
  });

  const [tableMenuOpen, setTableMenuOpen] = useState(false);
  const [tableOptions, setTableOptions] = useState({
    width: '100%',
    borderSize: 1,
    cellPadding: 8,
  });
  const tableMenuRef = useRef<HTMLDivElement | null>(null);

  const isTableActive = editor?.isActive('table') ?? false;

  const updateTableStyles = useCallback(
    (options: { width: string; borderSize: number; cellPadding: number }) => {
      if (!editor?.isActive('table')) {
        return;
      }

      editor
        .chain()
        .focus()
        .updateAttributes('table', {
          style: `width: ${options.width}; --table-border: ${options.borderSize}px solid #334155; --table-cell-padding: ${options.cellPadding}px;`,
        })
        .run();
    },
    [editor]
  );

  const setTableOption = useCallback(
    (field: 'width' | 'borderSize' | 'cellPadding', value: string | number) => {
      const next = {
        ...tableOptions,
        [field]: value,
      };

      setTableOptions(next);
      updateTableStyles(next);
    },
    [tableOptions, updateTableStyles]
  );

  const toggleTableMenu = useCallback(() => {
    setTableMenuOpen((open) => !open);
  }, []);

  const toggleHeaderRow = useCallback(() => {
    editor?.chain().focus().toggleHeaderRow().run();
  }, [editor]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!tableMenuOpen || !tableMenuRef.current) {
        return;
      }

      if (event.target instanceof Node && !tableMenuRef.current.contains(event.target)) {
        setTableMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [tableMenuOpen]);

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  const toggleBold = useCallback(() => {
    editor?.chain().focus().toggleBold().run();
  }, [editor]);

  const toggleItalic = useCallback(() => {
    editor?.chain().focus().toggleItalic().run();
  }, [editor]);

  const toggleHeading = useCallback((level: 1 | 2 | 3) => {
    editor?.chain().focus().toggleHeading({ level }).run();
  }, [editor]);

  const toggleBulletList = useCallback(() => {
    editor?.chain().focus().toggleBulletList().run();
  }, [editor]);

  const toggleOrderedList = useCallback(() => {
    editor?.chain().focus().toggleOrderedList().run();
  }, [editor]);

  const insertTable = useCallback(() => {
    editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, [editor]);

  const addRowBefore = useCallback(() => {
    editor?.chain().focus().addRowBefore().run();
  }, [editor]);

  const addRowAfter = useCallback(() => {
    editor?.chain().focus().addRowAfter().run();
  }, [editor]);

  const addColumnBefore = useCallback(() => {
    editor?.chain().focus().addColumnBefore().run();
  }, [editor]);

  const addColumnAfter = useCallback(() => {
    editor?.chain().focus().addColumnAfter().run();
  }, [editor]);

  const deleteRow = useCallback(() => {
    editor?.chain().focus().deleteRow().run();
  }, [editor]);

  const deleteColumn = useCallback(() => {
    editor?.chain().focus().deleteColumn().run();
  }, [editor]);

  const deleteTable = useCallback(() => {
    editor?.chain().focus().deleteTable().run();
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className={`rich-text-editor ${className}`}>
      <div className="editor-toolbar">
        <button
          onClick={toggleBold}
          className={`toolbar-btn ${editor.isActive('bold') ? 'active' : ''}`}
          type="button"
          title="Bold (Ctrl+B)"
        >
          <strong>B</strong>
        </button>
        <button
          onClick={toggleItalic}
          className={`toolbar-btn ${editor.isActive('italic') ? 'active' : ''}`}
          type="button"
          title="Italic (Ctrl+I)"
        >
          <em>I</em>
        </button>
        <div className="toolbar-divider"></div>
        <button
          onClick={() => toggleHeading(1)}
          className={`toolbar-btn ${editor.isActive('heading', { level: 1 }) ? 'active' : ''}`}
          type="button"
          title="Heading 1"
        >
          H1
        </button>
        <button
          onClick={() => toggleHeading(2)}
          className={`toolbar-btn ${editor.isActive('heading', { level: 2 }) ? 'active' : ''}`}
          type="button"
          title="Heading 2"
        >
          H2
        </button>
        <button
          onClick={() => toggleHeading(3)}
          className={`toolbar-btn ${editor.isActive('heading', { level: 3 }) ? 'active' : ''}`}
          type="button"
          title="Heading 3"
        >
          H3
        </button>
        <div className="toolbar-divider"></div>
        <button
          onClick={toggleBulletList}
          className={`toolbar-btn ${editor.isActive('bulletList') ? 'active' : ''}`}
          type="button"
          title="Bullet List"
        >
          • List
        </button>
        <button
          onClick={toggleOrderedList}
          className={`toolbar-btn ${editor.isActive('orderedList') ? 'active' : ''}`}
          type="button"
          title="Numbered List"
        >
          1. List
        </button>
        <div className="toolbar-divider"></div>
        <div className="toolbar-dropdown" ref={tableMenuRef}>
          <button
            onClick={toggleTableMenu}
            className={`toolbar-btn ${tableMenuOpen ? 'active' : ''}`}
            type="button"
            title="Table options"
          >
            Table
            <span className="toolbar-dropdown-caret">▾</span>
          </button>

          {tableMenuOpen && (
            <div className="table-dropdown-panel">
              <div className="table-dropdown-header">
                <div>
                  <div className="table-dropdown-title">Table</div>
                  <div className="table-dropdown-subtitle">Insert and style tables</div>
                </div>
              </div>

              <div className="table-dropdown-section">
                <button
                  onClick={insertTable}
                  className="toolbar-btn table-option-btn"
                  type="button"
                >
                  Insert table
                </button>
                <button
                  onClick={toggleHeaderRow}
                  className={`toolbar-btn table-option-btn ${editor?.isActive('tableHeader') ? 'active' : ''}`}
                  type="button"
                >
                  Header row
                </button>
              </div>

              <div className="table-dropdown-section table-properties">
                <div className="table-property-group">
                  <label>Width</label>
                  <input
                    type="text"
                    value={tableOptions.width}
                    onChange={(event) => setTableOption('width', event.target.value)}
                    placeholder="100% or 500px"
                  />
                </div>
                <div className="table-property-group">
                  <label>Border</label>
                  <input
                    type="number"
                    min={0}
                    value={tableOptions.borderSize}
                    onChange={(event) => setTableOption('borderSize', Number(event.target.value))}
                  />
                </div>
                <div className="table-property-group">
                  <label>Padding</label>
                  <input
                    type="number"
                    min={0}
                    value={tableOptions.cellPadding}
                    onChange={(event) => setTableOption('cellPadding', Number(event.target.value))}
                  />
                </div>
              </div>

              <div className="table-dropdown-section table-dropdown-actions">
                <button
                  onClick={addRowBefore}
                  className="toolbar-btn"
                  type="button"
                >
                  Add row before
                </button>
                <button
                  onClick={addRowAfter}
                  className="toolbar-btn"
                  type="button"
                >
                  Add row after
                </button>
                <button
                  onClick={addColumnBefore}
                  className="toolbar-btn"
                  type="button"
                >
                  Add column before
                </button>
                <button
                  onClick={addColumnAfter}
                  className="toolbar-btn"
                  type="button"
                >
                  Add column after
                </button>
                <button
                  onClick={deleteRow}
                  className="toolbar-btn"
                  type="button"
                >
                  Delete row
                </button>
                <button
                  onClick={deleteColumn}
                  className="toolbar-btn"
                  type="button"
                >
                  Delete column
                </button>
                <button
                  onClick={deleteTable}
                  className="toolbar-btn destructive"
                  type="button"
                >
                  Delete table
                </button>
              </div>

              {!isTableActive && (
                <div className="table-dropdown-note">
                  Select a table cell to apply changes to an existing table.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
};