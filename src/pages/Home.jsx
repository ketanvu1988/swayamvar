import React from "react";
import { Link } from "react-router-dom";
import profiles from "../data/profile_data.json";




function Home() {
  return (
    <div className="container py-5">
      

      <div className="row">
        {profiles.map((p) => (
          <div key={p.id} className="col-md-3 col-sm-6 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={p.photo[0]}
                className="card-img-top"
                alt={p.name}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title mb-1">{p.name}</h5>
                <p className="text-muted mb-1">
                  {p.age} yrs | {p.location}
                </p>
                <p className="text-secondary small">{p.profession.designation}</p>
                <Link
                  to={`/profile/${p.id}`}
                  state={{ profile: p }}
                  className="btn btn-primary btn-sm w-100"
                >
                  View Profile
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
