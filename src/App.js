import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const append = (val) => setInput((prev) => prev + val);

  const calculate = () => {
    if (!input) {
      setResult("Error");
      return;
    }
    try {
      // eslint-disable-next-line no-new-func
      const raw = Function('"use strict"; return (' + input + ")")();
      setResult(String(raw));
      setInput(String(raw));
    } catch {
      setResult("Error");
    }
  };

  const clear = () => {
    setInput("");
    setResult("");
  };

  const styles = {
    body: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#f0f0f0",
      fontFamily: "Arial, sans-serif",
    },
    calculator: {
      backgroundColor: "#fff",
      borderRadius: "10px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
      padding: "20px",
      width: "280px",
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      fontSize: "18px",
      textAlign: "right",
      border: "1px solid #ccc",
      borderRadius: "6px",
      marginBottom: "8px",
      outline: "none",
      boxSizing: "border-box",
      backgroundColor: "#fafafa",
      color: "#333",
    },
    result: {
      textAlign: "right",
      fontSize: "22px",
      fontWeight: "bold",
      color: "#222",
      minHeight: "32px",
      marginBottom: "14px",
      padding: "0 4px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "8px",
    },
    btn: {
      padding: "16px 0",
      fontSize: "16px",
      borderRadius: "6px",
      border: "1px solid #ddd",
      backgroundColor: "#f9f9f9",
      cursor: "pointer",
      color: "#333",
    },
    btnOperator: {
      padding: "16px 0",
      fontSize: "16px",
      borderRadius: "6px",
      border: "1px solid #ddd",
      backgroundColor: "#e8f0fe",
      cursor: "pointer",
      color: "#1a73e8",
      fontWeight: "bold",
    },
    btnClear: {
      padding: "16px 0",
      fontSize: "16px",
      borderRadius: "6px",
      border: "1px solid #ddd",
      backgroundColor: "#fdecea",
      cursor: "pointer",
      color: "#d93025",
      fontWeight: "bold",
    },
    btnEquals: {
      padding: "16px 0",
      fontSize: "18px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#1a73e8",
      cursor: "pointer",
      color: "#fff",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.body}>
      <div style={styles.calculator}>
        {/* Input field */}
        <input
          id="inputField"
          type="text"
          style={styles.input}
          value={input}
          placeholder="0"
          readOnly
        />

        {/* Result display */}
        <div id="result" style={styles.result}>
          {result}
        </div>

        {/* Buttons */}
        <div style={styles.grid}>
          <button style={styles.btnClear}  onClick={clear}>C</button>
          <button style={styles.btnOperator} onClick={() => append("/")}>/</button>
          <button style={styles.btnOperator} onClick={() => append("*")}>*</button>
          <button style={styles.btnOperator} onClick={() => append("-")}>-</button>

          <button style={styles.btn} onClick={() => append("7")}>7</button>
          <button style={styles.btn} onClick={() => append("8")}>8</button>
          <button style={styles.btn} onClick={() => append("9")}>9</button>
          <button style={styles.btnOperator} onClick={() => append("+")}>+</button>

          <button style={styles.btn} onClick={() => append("4")}>4</button>
          <button style={styles.btn} onClick={() => append("5")}>5</button>
          <button style={styles.btn} onClick={() => append("6")}>6</button>
          <button style={styles.btn} onClick={() => append("1")}>1</button>

          <button style={styles.btn} onClick={() => append("2")}>2</button>
          <button style={styles.btn} onClick={() => append("3")}>3</button>
          <button style={styles.btn} onClick={() => append("0")}>0</button>
          <button style={styles.btnEquals} onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
}