# Formulario React + n8n

Una aplicación React con TypeScript que permite enviar datos de usuario a través de un webhook de n8n.

## 🚀 Características

- **React 19** con TypeScript
- **React Router** para navegación
- **Zod** para validación de formularios
- **React Hook Form** para manejo de formularios
- **Tailwind CSS** para estilos modernos e industriales
- **Conexión con n8n** a través de webhook

## 📋 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
├── pages/              # Páginas principales
│   ├── WelcomePage.tsx # Página de bienvenida
│   └── FormPage.tsx    # Página del formulario
├── schemas/            # Esquemas de validación Zod
│   └── formSchema.ts   # Validación del formulario
├── services/           # Servicios para APIs
│   └── n8nService.ts   # Comunicación con n8n
├── App.tsx            # Componente principal con rutas
└── main.tsx           # Punto de entrada
```

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

## 🎯 Funcionalidades

### Página de Bienvenida

- Diseño moderno y profesional
- Botón que redirige al formulario
- Información sobre la aplicación

### Formulario de Registro

- **Campo Nombre**: Validación de texto (2-50 caracteres, solo letras)
- **Campo Edad**: Validación numérica (1-120 años)
- Validación en tiempo real con Zod
- Estados de carga durante el envío
- Mensajes de éxito/error
- Integración con n8n webhook

### Validaciones

- Nombre: mínimo 2 caracteres, máximo 50, solo letras y espacios
- Edad: número entero entre 1 y 120
- Validación en tiempo real
- Mensajes de error descriptivos

## 🔧 Configuración n8n

La aplicación está configurada para enviar datos a:

```
http://10.12.9.26:5678/webhook-test/enviar-mensaje
```

### Estructura de datos enviados:

```json
{
  "nombre": "string",
  "edad": number
}
```

## 🎨 Estilos

El proyecto utiliza Tailwind CSS con:

- Paleta de colores profesional (tonos azul/indigo)
- Gradientes suaves
- Animaciones y transiciones
- Diseño responsivo
- Componentes con sombras y efectos modernos

## 📱 Rutas

- `/` - Página de bienvenida
- `/formulario` - Formulario de registro

## 🚀 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construcción para producción
npm run preview  # Vista previa del build
npm run lint     # Verificación de código
```

## 🔧 Tecnologías Utilizadas

- **React 19** - Framework principal
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **React Router Dom** - Manejo de rutas
- **Zod** - Validación de esquemas
- **React Hook Form** - Manejo de formularios
- **@hookform/resolvers** - Integración Zod + React Hook Form
- **Tailwind CSS** - Framework de estilos
- **ESLint** - Linting de código

## 📦 Estructura de Datos

### FormData Type

```typescript
interface FormData {
  nombre: string; // 2-50 caracteres, solo letras
  edad: number; // 1-120, número entero
}
```

### API Response Type

```typescript
interface ApiResponse {
  success: boolean;
  message: string;
  data?: unknown;
}
```

## 🔍 Características Técnicas

- **Manejo de Estados**: useState para UI states
- **Validación**: Zod schemas con React Hook Form
- **Error Handling**: Try/catch con mensajes de usuario
- **Loading States**: Indicadores visuales durante requests
- **Responsive Design**: Mobile-first approach
- **TypeScript**: Tipado completo en toda la aplicación
- **Modern CSS**: Flexbox, Grid, Custom properties

## 🎯 Buenas Prácticas Implementadas

- Separación de responsabilidades (componentes, servicios, schemas)
- Tipado estricto con TypeScript
- Validación robusta de formularios
- Manejo de errores consistente
- Código limpio y mantenible
- Estructura de carpetas organizada
- Reutilización de componentes
- Estados de carga y feedback al usuario

## 🔄 Flujo de la Aplicación

1. Usuario accede a la página de bienvenida (`/`)
2. Hace clic en "Ir al Formulario"
3. Navega al formulario (`/formulario`)
4. Completa los campos (nombre y edad)
5. El formulario valida en tiempo real
6. Al enviar, los datos se envían al webhook de n8n
7. Se muestra mensaje de éxito o error
8. Usuario puede volver al inicio o enviar otro formulario
