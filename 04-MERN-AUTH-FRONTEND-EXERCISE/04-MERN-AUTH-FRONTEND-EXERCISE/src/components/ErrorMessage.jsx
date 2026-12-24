export default function ErrorMessage({ error }) {
  if (!error) return null;

  return (
    <div className="alert error" role="alert">
      <strong>{error.message}</strong>
      {error.errors && error.errors.length > 0 && (
        <ul>
          {error.errors.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
