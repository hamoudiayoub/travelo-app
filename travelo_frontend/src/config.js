// URL publique de l'API backend, injectee au build (ARG Docker REACT_APP_API_URL).
// Valeur par defaut : comportement du Devoir 1 (Docker Compose / Swarm).
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

export default API_URL;
