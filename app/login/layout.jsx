export const metadata = {
  title: "Administrator Login",
  description:
    "Secure administration portal login for Baderia Global Institute of Engineering and Management (BGIEM), Jabalpur.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function LoginLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#030816] text-white antialiased selection:bg-cyan-400/30 selection:text-cyan-100">
      {children}
    </div>
  );
}

