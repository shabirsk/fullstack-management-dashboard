export default function LoadingSpinner({ size = 40, text = 'Loading...' }) {
  return (
    <div className="loading-spinner">
      <div className="spinner" style={{ width: size, height: size }}></div>
      <p>{text}</p>
    </div>
  );
}
