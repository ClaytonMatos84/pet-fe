const SERVER_API_URL = process.env.INTERNAL_API_URL;
const CLIENT_API_URL = process.env.NEXT_PUBLIC_API_URL;

function getApiUrl() {
  return typeof window === "undefined" ? SERVER_API_URL : CLIENT_API_URL;
}

export class ApiError extends Error {
  status: number;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let fieldErrors: Record<string, string> | undefined;
    let message = "Ocorreu um erro inesperado. Tente novamente.";

    try {
      const body = await response.json();
      if (body.fieldErrors) {
        fieldErrors = body.fieldErrors;
        message = "Erro de validação. Verifique os campos.";
      } else if (body.message) {
        message = body.message;
      }
    } catch {
      // response body is not JSON
    }

    console.error(`API Error [${response.status}]: ${response.url}`, {
      status: response.status,
      fieldErrors,
    });

    throw new ApiError(message, response.status, fieldErrors);
  }

  return response.json();
}

export async function api<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = `${getApiUrl()}${path}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    return handleResponse<T>(response);
  } catch (error) {
    if (error instanceof ApiError) throw error;

    console.error("Erro de conexão com o servidor:", error);
    throw new ApiError(
      "Não foi possível conectar ao servidor. Verifique se o backend está rodando.",
      0
    );
  }
}

export async function apiDelete(path: string): Promise<void> {
  const url = `${getApiUrl()}${path}`;

  try {
    const response = await fetch(url, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const message =
        response.status === 404
          ? "Recurso não encontrado."
          : "Erro ao excluir. Tente novamente.";
      throw new ApiError(message, response.status);
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;

    console.error("Erro de conexão com o servidor:", error);
    throw new ApiError(
      "Não foi possível conectar ao servidor. Verifique se o backend está rodando.",
      0
    );
  }
}
