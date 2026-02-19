import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Diagnose JSON errors to find the "Unexpected token <" root cause
window.addEventListener('unhandledrejection', event => {
    if (event.reason && event.reason.message && (event.reason.message.includes('Unexpected token') || event.reason.message.includes('JSON'))) {
        console.error('Captured Promise JSON Error:', event.reason);
    }
});

window.onerror = function (message, source, lineno, colno, error) {
    const msg = message.toString();
    if (msg.includes('Unexpected token') || msg.includes('JSON')) {
        console.error('Captured Global JSON Error:', { message, source, lineno, colno, error });
    }
    return false;
};

// Debug: Log when app starts
console.log('Bond 2.0 app starting...');

const rootElement = document.getElementById("root");
if (!rootElement) {
    document.body.innerHTML = '<div style="padding: 20px; text-align: center; font-family: sans-serif;"><h1>Error: Root element not found</h1><p>Please check that index.html has a &lt;div id="root"&gt; element.</p></div>';
} else {
    createRoot(rootElement).render(<App />);
}
