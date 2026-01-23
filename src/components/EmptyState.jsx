function EmptyState({ icon, title, message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-scale-in">
      <div className="text-6xl mb-4 opacity-50">{icon}</div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 max-w-md">{message}</p>
    </div>
  );
}

export default EmptyState;
