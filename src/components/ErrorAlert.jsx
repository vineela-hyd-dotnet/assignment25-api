import React from "react";

const ErrorAlert = ({ message }) => {
  return (
    <div style={{ color: "white", background: "red", padding: "10px", margin: "10px 0", borderRadius: "5px" }}>
      {message}
    </div>
  );
};

export default ErrorAlert;