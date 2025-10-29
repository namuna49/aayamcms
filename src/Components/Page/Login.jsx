import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  //   const navigate = useNavigate();
  //   const { login } = useAuth();

  //   const handleLogin = async (values, { setSubmitting, resetForm }) => {
  //     setError("");
  //     try {
  //       const success = await login(values.email, values.password);
  //       if (success) {
  //         resetForm();
  //         navigate("/");
  //       } else {
  //         setError("Invalid email or password.");
  //       }
  //     } catch (err) {
  //       setError(
  //         err.response?.data?.message || "Login failed. Please try again."
  //       );
  //     } finally {
  //       setSubmitting(false);
  //     }
  //   };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-red-900 to-gray-800 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-red-800/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md mx-auto p-8">
        <div className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg mb-3">
              <img
                src="/images/logo.png"
                alt="Logo"
                className="w-10 h-10 object-contain"
              />
            </div>
            <h2 className="text-2xl font-semibold text-white">
              Welcome Aayam Global
            </h2>
            <p className="text-sm text-gray-300 mt-1">Admin Dashboard</p>
          </div>

          {error && (
            <div className="mb-4 bg-red-500/10 border border-red-400/30 text-red-300 text-sm text-center p-3 rounded-lg">
              {error}
            </div>
          )}

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={Yup.object({
              email: Yup.string().email("Invalid email").required("Required"),
              password: Yup.string()
                .min(6, "At least 6 characters")
                .required("Required"),
            })}
            onSubmit={handleLogin}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                {/* Email Field */}
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-3.5 text-red-400"
                  />
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email address"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-sm text-red-300 mt-1"
                  />
                </div>

                {/* Password Field */}
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-3 top-3.5 text-red-400"
                  />
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-gray-400 hover:text-red-400 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-sm text-red-300 mt-1"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={18} />{" "}
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </Form>
            )}
          </Formik>

          <p className="text-center text-gray-400 text-xs mt-6">
            © {new Date().getFullYear()} Your Company • Secure Access
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
