import { useState } from "react";

export default function Visible() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} Details
      </button>

      {visible && (
        <p>Welcome to Student Management System</p>
      )}
    </>
  );
}