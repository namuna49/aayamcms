import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, Mail, Lock, Loader2 } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (values, { setSubmitting, resetForm }) => {
    // login logic here
  };

  return (
    <div className="h-screen flex">
      {/* Left side - background with shapes */}
      <div className="flex-1 relative bg-red-200 flex items-center justify-center overflow-hidden">
        <div className="absolute w-96 h-96 bg-red-400/30 rounded-full -top-20 -left-20 blur-3xl animate-blob"></div>
        <div className="absolute w-96 h-96 bg-white/20 rounded-full -bottom-20 -right-20 blur-3xl animate-blob animation-delay-4000"></div>
        <div className="absolute w-72 h-72 bg-red-700/20 rounded-full top-1/3 right-10 blur-2xl animate-blob animation-delay-2000"></div>
        <div className="text-red-600 text-center px-8">
          <h1 className="text-4xl font-bold mb-4 animate-pulse">
            Welcome to Aayam Global
          </h1>
          <p className="text-lg text-red/80">
            A GOOD EDUCATION IS A FOUNDATION FOR A BETTER FUTURE
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-md p-10 bg-white rounded-3xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 animate-fadeIn">
          <div className="flex flex-col items-center mb-8">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-24 h-24 object-contain mb-3 animate-bounce"
            />
            <h2 className="text-3xl font-bold text-red-600 tracking-wide animate-pulse">
              Aayam Global School
            </h2>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm text-center p-3 rounded-lg animate-shake">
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
              <Form className="space-y-6">
                {/* Email */}
                <div className="relative group">
                  <Mail
                    size={20}
                    className="absolute left-4 top-4 text-red-600"
                  />
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email address"
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-200 transition-all duration-300 group-focus-within:scale-105"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-sm text-red-600 mt-1"
                  />
                </div>

                {/* Password */}
                <div className="relative group">
                  <Lock
                    size={20}
                    className="absolute left-4 top-4 text-red-600"
                  />
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="w-full pl-12 pr-12 py-3 rounded-2xl border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-200 transition-all duration-300 group-focus-within:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-gray-400 hover:text-red-600 transition-all duration-300"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-sm text-red-600 mt-1"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 flex items-center justify-center disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="animate-spin mr-2 text-white"
                        size={20}
                      />
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </Form>
            )}
          </Formik>

          <p className="text-center text-gray-400 text-xs mt-8 animate-fadeIn">
            © {new Date().getFullYear()} Aayam Global • Secure Access
          </p>
        </div>
      </div>

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 8s infinite;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease forwards;
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }
        .animate-shake {
          animation: shake 0.5s ease;
        }

        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }
        .animate-pulse {
          animation: pulse 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default Login;
