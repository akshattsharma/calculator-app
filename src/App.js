import { useState } from "react";

const buttons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "C", "0", "=", "+"
];

export default function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState(null);

  const handleButton = (val) => {
    if (val === "C") {
      setExpression("");
      setResult(null);
    } else if (val === "=") {
      try {
        if (expression === "") {
          setResult("Error");
        } else {
          // eslint-disable-next-line no-eval
          const evalResult = Function('"use strict"; return (' + expression + ")")();
          setResult(evalResult);
        }
      } catch {
        setResult("Error");
      }
    } else {
      setResult(null);
      setExpression((prev) => prev + val);
    }
  };

  const displayValue = result !== null ? String(result) : expression;

  const isOperator = (b) => ["/", "*", "-", "+"].includes(b);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.brand}>CALC</div>

        {/* Input field — required by spec */}
        <input
          type="text"
          readOnly
          value={displayValue}
          style={styles.input}
        />

        {/* Result display div — required by spec */}
        <div style={styles.resultDiv}>
          {result !== null ? result : ""}
        </div>

        <div style={styles.grid}>
          {buttons.map((btn) => {
            const isOp = isOperator(btn);
            const isEq = btn === "=";
            const isClear = btn === "C";
            return (
              <button
                key={btn}
                onClick={() => handleButton(btn)}
                style={{
                  ...styles.btn,
                  ...(isOp ? styles.btnOp : {}),
                  ...(isEq ? styles.btnEq : {}),
                  ...(isClear ? styles.btnClear : {}),
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.filter = "brightness(1.15)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.filter = "brightness(1)";
                }}
                onMouseDown={e => {
                  e.currentTarget.style.transform = "translateY(1px)";
                }}
                onMouseUp={e => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    fontFamily: "'Courier New', Courier, monospace",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "20px",
    padding: "28px 24px",
    width: "300px",
    boxShadow: "0 25px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
  },
  brand: {
    textAlign: "center",
    color: "rgba(255,255,255,0.3)",
    fontSize: "11px",
    letterSpacing: "6px",
    marginBottom: "16px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    background: "rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "22px",
    textAlign: "right",
    padding: "12px 14px",
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "'Courier New', Courier, monospace",
    letterSpacing: "1px",
    marginBottom: "4px",
  },
  resultDiv: {
    textAlign: "right",
    color: "rgba(100,220,180,0.85)",
    fontSize: "13px",
    minHeight: "20px",
    paddingRight: "4px",
    marginBottom: "16px",
    fontFamily: "'Courier New', Courier, monospace",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
  },
  btn: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: "18px",
    padding: "16px 0",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "transform 0.1s ease, filter 0.1s ease",
    fontFamily: "'Courier New', Courier, monospace",
    fontWeight: "bold",
  },
  btnOp: {
    background: "rgba(100,120,255,0.25)",
    borderColor: "rgba(100,120,255,0.4)",
    color: "#a0aaff",
  },
  btnEq: {
    background: "linear-gradient(135deg, #00c9a7, #0096ff)",
    borderColor: "transparent",
    color: "#fff",
    boxShadow: "0 4px 15px rgba(0,150,255,0.3)",
  },
  btnClear: {
    background: "rgba(255,80,80,0.2)",
    borderColor: "rgba(255,80,80,0.4)",
    color: "#ff8080",
  },
};