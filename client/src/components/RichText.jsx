import { Fragment } from 'react';

/** Renders simple **bold** markers and keeps line breaks. Escaping is not needed because we only create text nodes and <strong>. */
export default function RichText({ text, className = '' }) {
  const source = String(text || '');
  const lines = source.split('\n');
  return (
    <div className={`whitespace-pre-wrap ${className}`}>
      {lines.map((line, li) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <Fragment key={li}>
            {parts.map((part, pi) => {
              if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
                return (
                  <strong key={pi} className="font-bold text-slate-900">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <Fragment key={pi}>{part}</Fragment>;
            })}
            {li < lines.length - 1 ? '\n' : null}
          </Fragment>
        );
      })}
    </div>
  );
}
