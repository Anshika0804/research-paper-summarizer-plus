// import React from "react";
// import { Link } from "react-router-dom";

// export default function Dashboard() {
//   return (
//     <div className="container mt-5">
//       <h2 className="mb-4">Dashboard</h2>
//       <div className="card p-4 shadow">
//         <h4>Welcome to your Dashboard!</h4>
//         <p>This is a simple Bootstrap layout for your app.</p>
//         <Link to="/" className="btn btn-primary mt-3">
//           Logout
//         </Link>
//       </div>
//     </div>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="display-4">Welcome to Research Portal</h2>
        <p className="lead">Upload papers, chat with AI, and explore research!</p>
      </div>

      {/* Action Buttons */}
      <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
        <button className="btn btn-primary btn-lg">Upload Paper</button>
        <button className="btn btn-success btn-lg">Chatbot</button>
        <button className="btn btn-info btn-lg">Search Papers</button>
      </div>

      {/* Dashboard Cards */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h5 className="card-title">My Papers</h5>
              <p className="card-text">View all papers you have uploaded.</p>
              <button className="btn btn-outline-primary">View</button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h5 className="card-title">Recent Papers</h5>
              <p className="card-text">Check out the latest research papers.</p>
              <button className="btn btn-outline-primary">Explore</button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h5 className="card-title">Statistics</h5>
              <p className="card-text">See dashboard statistics and analytics.</p>
              <button className="btn btn-outline-primary">View Stats</button>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="text-center mt-5">
        <Link to="/" className="btn btn-danger btn-lg">
          Logout
        </Link>
      </div>
    </div>
  );
}
