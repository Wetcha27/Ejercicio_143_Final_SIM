/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { simular } from "../api/api";

const DataForm = ({ respuestas, setRespuestas }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      // cantidad de autos vendidos 0..8 en porcentaje
      prob_auto_0: 20,
      prob_auto_1: 18,
      prob_auto_2: 16,
      prob_auto_3: 15,
      prob_auto_4: 14,
      prob_auto_5: 5,
      prob_auto_6: 5,
      prob_auto_7: 5,
      prob_auto_8: 2,
      // tipos de autos A..E en porcentaje
      tipo_auto_a: 40,
      tipo_auto_b: 25,
      tipo_auto_c: 17,
      tipo_auto_d: 11,
      tipo_auto_e: 7,
      n: 10000,
      primer_rta: 1,
      cant_a_mostrar: 50,
    },
  });
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    console.log(respuestas);
  }, [respuestas]);

  const normalize = (val) => {
    const f = parseFloat(val);
    if (isNaN(f)) return 0;
    return f > 1 ? f / 100 : f;
  };

  const onSubmit = async (data) => {
    // Normalizar probabilidades de cantidad
    for (let i = 0; i <= 8; i++) {
      data[`prob_auto_${i}`] = normalize(data[`prob_auto_${i}`]);
    }
    // Normalizar tipos
    ["a", "b", "c", "d", "e"].forEach((t) => {
      data[`tipo_auto_${t}`] = normalize(data[`tipo_auto_${t}`]);
    });

    data.n = parseInt(data.n);
    data.primer_rta = parseInt(data.primer_rta);
    data.cant_a_mostrar = parseInt(data.cant_a_mostrar);

    const response = await simular(data);
    if (typeof response === "string" || response?.error) {
      setError(response.error || response);
      return;
    }
    setError("");
    setRespuestas(response);
    navigate("/tabla");
  };

  return (
    <>
      <div className="card">
        <h3>Distribución de cantidad de autos vendidos (0 a 8)</h3>
        <Row>
          {Array.from({ length: 9 }).map((_, i) => (
            <Col key={i} md={4}>
              <Form.Group controlId={`prob_auto_${i}`} style={{ margin: "8px" }}>
                <div className="d-flex align-items-center">
                  <Form.Label
                    className="mr-2"
                    style={{
                      marginRight: "12px",
                      width: "220px",
                      textAlign: "left",
                    }}
                  >
                    {`P(venta = ${i}) (%)`}
                  </Form.Label>
                  <Controller
                    name={`prob_auto_${i}`}
                    control={control}
                    rules={{
                      required: "Requerido",
                      pattern: {
                        value: /^(\d{1,2}(\.\d*)?|100(\.0*)?)$/,
                        message: "Porcentaje inválido",
                      },
                    }}
                    render={({ field }) => (
                      <Form.Control type="number" {...field} placeholder="%" />
                    )}
                  />
                </div>
                {errors[`prob_auto_${i}`] && (
                  <span
                    style={{
                      marginLeft: "140px",
                      color: "red",
                      fontWeight: "600",
                    }}
                  >
                    {errors[`prob_auto_${i}`].message}
                  </span>
                )}
              </Form.Group>
            </Col>
          ))}
        </Row>

        <hr />
        <h3>Distribución de tipos de autos (A a E)</h3>
        <Row>
          {["a", "b", "c", "d", "e"].map((t) => (
            <Col key={t} md={4}>
              <Form.Group controlId={`tipo_auto_${t}`} style={{ margin: "8px" }}>
                <div className="d-flex align-items-center">
                  <Form.Label
                    className="mr-2"
                    style={{
                      marginRight: "12px",
                      width: "220px",
                      textAlign: "left",
                    }}
                  >
                    {`Tipo ${t.toUpperCase()} (%)`}
                  </Form.Label>
                  <Controller
                    name={`tipo_auto_${t}`}
                    control={control}
                    rules={{
                      required: "Requerido",
                      pattern: {
                        value: /^(\d{1,2}(\.\d*)?|100(\.0*)?)$/,
                        message: "Porcentaje inválido",
                      },
                    }}
                    render={({ field }) => (
                      <Form.Control type="number" {...field} placeholder="%" />
                    )}
                  />
                </div>
                {errors[`tipo_auto_${t}`] && (
                  <span
                    style={{
                      marginLeft: "140px",
                      color: "red",
                      fontWeight: "600",
                    }}
                  >
                    {errors[`tipo_auto_${t}`].message}
                  </span>
                )}
              </Form.Group>
            </Col>
          ))}
        </Row>

        <hr />
        <h3>Simulación</h3>
        <Row className="align-items-start">
          <Col>
            <Form.Group controlId="input_n" style={{ margin: "8px" }}>
              <div className="d-flex align-items-center">
                <Form.Label
                  className="mr-2"
                  style={{
                    marginRight: "12px",
                    width: "500px",
                    textAlign: "left",
                  }}
                >
                  Cantidad de simulaciones (semanas)
                </Form.Label>
                <Controller
                  name="n"
                  control={control}
                  rules={{
                    pattern: {
                      value: /^[0-9]+$/,
                      message: "Solo se permiten números positivos en este campo",
                    },
                    required: {
                      value: true,
                      message: "Este campo es requerido",
                    },
                    max: {
                      value: 100000000,
                      message: "El valor máximo es 100000000",
                    },
                  }}
                  render={({ field }) => (
                    <Form.Control type="number" {...field} />
                  )}
                />
              </div>
              {errors.n && (
                <span style={{ color: "red", fontWeight: "600" }}>
                  {errors.n.message}
                </span>
              )}
            </Form.Group>
            <Form.Group controlId="input_primer" style={{ margin: "8px" }}>
              <div className="d-flex align-items-center">
                <Form.Label
                  className="mr-2"
                  style={{
                    marginRight: "12px",
                    width: "500px",
                    textAlign: "left",
                  }}
                >
                  Número de primera réplica a mostrar
                </Form.Label>
                <Controller
                  name="primer_rta"
                  control={control}
                  rules={{
                    pattern: {
                      value: /^[0-9]+$/,
                      message: "Solo se permiten números positivos en este campo",
                    },
                    required: {
                      value: true,
                      message: "Este campo es requerido",
                    },
                    min: {
                      value: 1,
                      message: "El valor mínimo permitido es 1",
                    },
                  }}
                  render={({ field }) => (
                    <Form.Control type="number" {...field} />
                  )}
                />
              </div>
              {errors.primer_rta && (
                <span style={{ color: "red", fontWeight: "600" }}>
                  {errors.primer_rta.message}
                </span>
              )}
            </Form.Group>
            <Form.Group controlId="input_cant" style={{ margin: "8px" }}>
              <div className="d-flex align-items-center">
                <Form.Label
                  className="mr-2"
                  style={{
                    marginRight: "12px",
                    width: "500px",
                    textAlign: "left",
                  }}
                >
                  Cantidad de réplicas a mostrar
                </Form.Label>
                <Controller
                  name="cant_a_mostrar"
                  control={control}
                  rules={{
                    pattern: {
                      value: /^[0-9]+$/,
                      message: "Solo se permiten números positivos en este campo",
                    },
                    required: {
                      value: true,
                      message: "Este campo es requerido",
                    },
                    min: {
                      value: 1,
                      message: "El valor mínimo permitido es 1",
                    },
                    max: {
                      value: 100000,
                      message: "El valor máximo es 100000",
                    },
                  }}
                  render={({ field }) => (
                    <Form.Control type="number" {...field} />
                  )}
                />
              </div>
              {errors.cant_a_mostrar && (
                <span style={{ color: "red", fontWeight: "600" }}>
                  {errors.cant_a_mostrar.message}
                </span>
              )}
            </Form.Group>
          </Col>
        </Row>
        {error && (
          <p style={{ color: "red", fontWeight: "600" }}>{error}</p>
        )}
        <Button className="btn" variant="success" onClick={handleSubmit(onSubmit)}>
          Simular
        </Button>
      </div>
    </>
  );
};

export { DataForm };
