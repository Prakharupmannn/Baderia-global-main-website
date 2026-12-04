export const metadata = {
  title: "Administrator Login | Baderia Global Engineering College",
  description:
    "Secure university administration portal login for Baderia Global Institute of Engineering and Management (BGIEM), Jabalpur.",
};

export default function LoginLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#030816] text-white antialiased selection:bg-cyan-400/30 selection:text-cyan-100">
      {children}
    </div>
  );
}

