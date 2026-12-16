export const NETWORK_MESSAGE = "Cannot reach the server. Please try again.";

export const getErrorInfo = (error) => {
  if (!error.response) {
    return { status: null, message: NETWORK_MESSAGE, errors: [] };
  }

  const data = error.response.data;
  const isJson = data && typeof data === "object";

  return {
    status: error.response.status,
    message: (isJson && data.message) || "Something went wrong. Please try again.",
    errors: isJson && Array.isArray(data.errors) ? data.errors : [],
  };
};
