import type { FormData } from "../schemas/formSchema";

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL as string;

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: unknown;
}

export const submitFormToN8N = async (
  formData: FormData
): Promise<ApiResponse> => {
  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    return {
      success: true,
      message: "Formulario enviado exitosamente",
      data: result,
    };
  } catch (error) {
    console.error("Error al enviar formulario:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Error desconocido al enviar el formulario",
    };
  }
};
