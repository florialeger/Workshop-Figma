import React from 'react';

export function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + Z', description: 'Undo' },
    { key: 'Alt + Drag', description: 'Duplicate' },
    { key: 'Ctrl + Scroll', description: 'Zoom' },
    { key: 'Shift + A', description: 'Add Auto Layout' },
    { key: 'Alt + H', description: 'Center Horizontally' },
    { key: 'Alt + S', description: 'Align Bottom' },
    { key: 'F', description: 'Frame Tool' },
    { key: 'T', description: 'Text Tool' },
  ];

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-fill-primary rounded-lg max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-h2-regular font-semibold">Figma Shortcuts</h3>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-fill-secondary rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="space-y-3 mb-6">
          {shortcuts.map((shortcut, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-3 border-b border-separator last:border-0"
            >
              <span className="text-body-regular">{shortcut.description}</span>
              <kbd className="bg-fill-secondary text-label-primary px-3 py-1 rounded text-caption-regular font-mono">
                {shortcut.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#"
            className="text-caption-regular text-label-secondary hover:text-label-primary underline"
          >
            Report a Bug
          </a>
        </div>
      </div>
    </div>
  );
}
