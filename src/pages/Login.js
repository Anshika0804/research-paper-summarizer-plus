// import React from "react";
// import { Link, useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     navigate("/dashboard");
//   };

//   return (
//     <div className="container mt-5">
//       <div className="row justify-content-center">
//         <div className="col-md-5">
//           <div className="card shadow p-4">
//             <h3 className="text-center mb-4">Login</h3>
//             <form onSubmit={handleLogin}>
//               <div className="mb-3">
//                 <label className="form-label">Email</label>
//                 <input type="email" className="form-control" required />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Password</label>
//                 <input type="password" className="form-control" required />
//               </div>
//               <button type="submit" className="btn btn-primary w-100">
//                 Login
//               </button>
//             </form>
//             <p className="mt-3 text-center">
//               Don't have an account? <Link to="/register">Register</Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg p-4 rounded-4">
            <div className="text-center mb-4">
              <h2 className="fw-bold">Welcome Back!</h2>
              <p className="text-muted">Login to access your research dashboard</p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input 
                  type="email" 
                  className="form-control form-control-lg" 
                  placeholder="Enter your email" 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input 
                  type="password" 
                  className="form-control form-control-lg" 
                  placeholder="Enter your password" 
                  required 
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg w-100 fw-bold"
              >
                Login
              </button>
            </form>

            <div className="text-center mt-4">
              <p className="text-muted">
                Don't have an account? <Link to="/register" className="text-decoration-none fw-semibold">Register</Link>
              </p>
              <p>
                <Link to="/forgot-password" className="text-decoration-none text-secondary">Forgot Password?</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
