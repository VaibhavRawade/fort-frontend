// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Mountain } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { toast } from "sonner";
// import { Link } from "react-router-dom";
// import heroImage from "@/assets/hero-fort.jpg";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [isSignup, setIsSignup] = useState(false);
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const navigate = useNavigate();

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!form.email.trim() || !form.password.trim()) {
//       toast.error("Please fill in all fields");
//       return;
//     }
//     if (isSignup && !form.name.trim()) {
//       toast.error("Please enter your name");
//       return;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
//       toast.error("Please enter a valid email");
//       return;
//     }
//     if (form.password.length < 6) {
//       toast.error("Password must be at least 6 characters");
//       return;
//     }
//     toast.success(isSignup ? "Account created successfully!" : "Logged in successfully!");
//     if (!isSignup) {
//         localStorage.setItem("isLoggedIn", "true");
// window.location.href = "/home";
//     }

//     setForm({ name: "", email: "", password: "" });
//   };

//   return (
//     <div className="relative min-h-screen flex items-center justify-center">
//       <div className="fixed inset-0 -z-10">
//         <img src={heroImage} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
//         <div className="absolute inset-0 bg-foreground/70 backdrop-blur-sm" />
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md mx-4 mt-16"
//       >
//         <div className="bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl p-8 shadow-2xl">
//           <div className="text-center mb-6">
//             <Link to="/" className="inline-flex items-center gap-2 mb-4">
//               <Mountain className="h-8 w-8 text-accent" />
//             </Link>
//             <h1 className="font-display text-2xl font-bold text-background">
//               {isSignup ? "Create Account" : "Welcome"}
//             </h1>
//             <p className="text-background/60 text-sm mt-1">
//               {isSignup ? "Join Sahyadri Fort Trails" : "Login to your account"}
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             {isSignup && (
//               <div>
//                 <label className="text-sm font-medium text-background/80 mb-1 block">Full Name</label>
//                 <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} className="bg-background/10 border-background/20 text-background placeholder:text-background/40" />
//               </div>
//             )}
//             <div>
//               <label className="text-sm font-medium text-background/80 mb-1 block">Email</label>
//               <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} className="bg-background/10 border-background/20 text-background placeholder:text-background/40" />
//             </div>
//             <div>
//               <label className="text-sm font-medium text-background/80 mb-1 block">Password</label>
//               <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} maxLength={128} className="bg-background/10 border-background/20 text-background placeholder:text-background/40" />
//             </div>
//             <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20">
//               {isSignup ? "Sign Up" : "Login"}
//             </Button>
//           </form>

//           <p className="text-center text-sm text-background/60 mt-6">
//             {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
//             <button onClick={() => setIsSignup(!isSignup)} className="text-accent font-medium hover:underline">
//               {isSignup ? "Login" : "Sign Up"}
//             </button>
//           </p>
//         </div>
//       </motion.div>
//     </div>
//   );
// }


import { useState } from "react";
import { motion } from "framer-motion";
import { Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-fort.jpg";

// ✅ IMPORT SERVICE
import { registerUser, loginUser } from "@/services/authService";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Validation
    if (!form.email.trim() || !form.password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    if (isSignup && !form.name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    // ✅ Match backend (6 digit password)
    if (!/^\d{6}$/.test(form.password)) {
      toast.error("Password must be exactly 6 digits");
      return;
    }

    try {
      if (isSignup) {
        // ✅ REGISTER API
        const res = await registerUser({
          fullName: form.name,
          email: form.email,
          password: form.password,
        });

        toast.success(res?.data?.message || "Registered successfully");

        // ✅ Clear form + switch to login
        setForm({ name: "", email: "", password: "" });
        setIsSignup(false);

        return; // stop further execution
      }

      // ✅ LOGIN API
      const res = await loginUser({
        email: form.email,
        password: form.password,
      });

      toast.success(res?.data?.message || "Login successful");

      // ✅ Store login data
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify(res?.data?.data));

      // ✅ Navigate
      navigate("/home");
      window.location.reload();

    } catch (error: any) {
      console.error(error);

      // ✅ Backend error handling
      if (error?.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Server not responding");
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <div className="fixed inset-0 -z-10">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/70 backdrop-blur-sm" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-4 mt-16"
      >
        <div className="bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl p-8 shadow-2xl">

          {/* Header */}
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <Mountain className="h-8 w-8 text-accent" />
            </Link>
            <h1 className="font-display text-2xl font-bold text-background">
              {isSignup ? "Create Account" : "Welcome"}
            </h1>
            <p className="text-background/60 text-sm mt-1">
              {isSignup ? "Join Sahyadri Fort Trails" : "Login to your account"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {isSignup && (
              <div>
                <label className="text-sm font-medium text-background/80 mb-1 block">
                  Full Name
                </label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  maxLength={100}
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
                />
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-background/80 mb-1 block">
                Email
              </label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                maxLength={255}
                className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-background/80 mb-1 block">
                Password
              </label>
              <Input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                maxLength={6}
                className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20"
            >
              {isSignup ? "Sign Up" : "Login"}
            </Button>
          </form>

          {/* Toggle */}
          <p className="text-center text-sm text-background/60 mt-6">
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="text-accent font-medium hover:underline"
            >
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>

        </div>
      </motion.div>
    </div>
  );
}