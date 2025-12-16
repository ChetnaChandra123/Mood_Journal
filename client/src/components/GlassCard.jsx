export default function GlassCard({ children }) {
  return (
    <div className="
      bg-glass
      backdrop-blur-glass
      rounded-2xl
      shadow-xl
      border border-white/20
      p-6
    ">
      {children}
    </div>
  );
}
