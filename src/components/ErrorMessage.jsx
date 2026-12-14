function ErrorMessage({ titre = 'Impossible de charger les données', message }) {
  return (
    <div className="error" role="alert">
      <strong>{titre}</strong>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
