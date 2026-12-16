// ErrorBoundary.jsx — Captura errores de render o chunks desactualizados con salida limpia
import React from 'react';
import { RefreshCw } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Button } from './Button';

function isChunkError(error) {
  const message = String(error?.message || '');
  return (
    error?.name === 'ChunkLoadError' ||
    /Failed to fetch dynamically imported module|Importing a module script failed/i.test(message)
  );
}

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, isChunk: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, isChunk: isChunkError(error) };
  }

  componentDidCatch(error, info) {
    console.error('[MARTINEZ-ASOCIADOS] Error de renderizado:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-[100dvh] bg-surface-canvas text-text-primary flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface border border-border-subtle rounded-panel p-6 sm:p-8 flex flex-col items-start gap-4">
          <BrandMark size="md" />
          <h1 className="font-serif text-2xl font-semibold text-text-primary leading-snug">
            {this.state.isChunk
              ? 'Hay una versión nueva del sitio disponible'
              : 'Algo no cargó como esperábamos'}
          </h1>
          <p className="text-sm leading-relaxed text-text-secondary">
            {this.state.isChunk
              ? 'Actualizá la página para cargar la versión más reciente de Martínez & Asociados.'
              : 'Ocurrió un inconveniente inesperado al mostrar esta sección. Probá recargar la página.'}
          </p>
          <Button onClick={this.handleReload} variant="primary" size="md">
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Recargar página</span>
          </Button>
        </div>
      </div>
    );
  }
}
