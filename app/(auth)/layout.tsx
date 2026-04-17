export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brav-sand flex items-center justify-center px-6 py-16">
      {children}
    </div>
  );
}
