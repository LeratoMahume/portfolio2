function App() {
  // Redirect to the static HTML portfolio
  window.location.href = '/index.html';

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-400 mb-4"></div>
        <p className="text-cyan-400 text-xl">Loading portfolio...</p>
      </div>
    </div>
  );
}

export default App;
