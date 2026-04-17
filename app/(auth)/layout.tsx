export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F6F2ED] flex items-center justify-center px-6 py-16">
      {children}
    </div>
  );
}
