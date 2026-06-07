import axios from 'axios';

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'Permintaan timeout. Silakan coba lagi.';
    }

    if (!error.response) {
      return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
    }

    if (error.response.status === 404) {
      return 'Data kendaraan tidak ditemukan.';
    }

    if (error.response.status >= 500) {
      return 'Server sedang bermasalah. Coba lagi nanti.';
    }

    const responseMessage =
      typeof error.response.data === 'object' &&
      error.response.data !== null &&
      'errors' in error.response.data &&
      Array.isArray((error.response.data as {errors?: Array<{detail?: string}>}).errors)
        ? (error.response.data as {errors: Array<{detail?: string}>}).errors[0]
            ?.detail
        : undefined;

    if (responseMessage) {
      return responseMessage;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Terjadi kesalahan. Silakan coba lagi.';
};
