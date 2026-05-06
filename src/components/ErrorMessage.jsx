export default function ErrorMessage({ message }) {
  if (!message) return;
  return <p style={{ color: "red", textAlign: "center" }}>⚠ {message}</p>;
}
