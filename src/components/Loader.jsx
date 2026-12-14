function Loader({ message = 'Chargement...' }) {
  return <p className="loader" role="status">{message}</p>;
}

export default Loader;
