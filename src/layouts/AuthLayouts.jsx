export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT SIDE (Brand Section) */}
      <div
        className="hidden lg:flex flex-col justify-center px-16
                      bg-indigo-600 text-white"
      >
        <h1 className="text-4xl font-bold mb-4">JobSphere</h1>
        <p className="text-lg text-indigo-100">
          Find jobs. Hire talent. Grow your career.
        </p>
      </div>

      {/* RIGHT SIDE (Form Section) */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
