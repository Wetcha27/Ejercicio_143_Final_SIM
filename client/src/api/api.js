import axios from "axios";

const simular = async (data) => {
  try {
    const response = await axios.post(
      `http://localhost:8080/montecarlo/simular`,
      data,
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    if (error.response?.data) return error.response.data;
    return { error: "Error de conexión" };
  }
};

export { simular };
