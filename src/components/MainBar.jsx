function MainBar({ children }) {
  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
      {children}
    </main>
  );
}

export default MainBar;
