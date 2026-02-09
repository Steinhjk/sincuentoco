import { Component } from 'react';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    handleReset = () => {
        this.setState({ hasError: false });
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100vh',
                    padding: '40px 20px',
                    textAlign: 'center',
                    fontFamily: 'Inter, system-ui, sans-serif',
                    backgroundColor: '#f8f9fa'
                }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1a1a1a', marginBottom: 12 }}>
                        Algo salio mal
                    </h1>
                    <p style={{ fontSize: '1rem', color: '#666', marginBottom: 32, maxWidth: 440 }}>
                        Ocurrio un error inesperado. Intenta recargar la pagina o volver al inicio.
                    </p>
                    <button
                        onClick={this.handleReset}
                        style={{
                            padding: '12px 28px',
                            borderRadius: 8,
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            background: '#3498db',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Volver al inicio
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
