import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenido</h1>
          <p className="text-gray-600 text-lg">
            Sistema de Registro de Usuarios
          </p>
        </div>

        <div className="mb-8">
          <p className="text-gray-500 leading-relaxed">
            Complete el formulario de registro para comenzar. Sus datos serán
            procesados de forma segura a través de nuestro sistema.
          </p>
        </div>

        <Link
          to="/formulario"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105 shadow-lg inline-block"
        >
          Ir al Formulario
        </Link>

        <div className="mt-6 text-sm text-gray-400">
          <p>Conectado con n8n • Seguro y Confiable</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
