import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function ProfileDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const profile = location.state?.profile;
  console.log("profile data:"+JSON.stringify(profile));
//  const [imgloc, setImage] = [];
  const [mainImage, setImage] = useState(profile.photo[0]);

  if (!profile) {
    return (
      <div className="container py-5 text-center">
        <h3>Profile not found</h3>
        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <>
    <div className="">
      <button className="btn btn-secondary m-1" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="row">
        <div className="col-md-4 text-center">
          <div className="row">
            <div className="col-md-12 img-view-div"> 
                   <img
                        src={mainImage}
                        alt={profile.name}
                        className="rounded shadow"
                        style={{ width: "100%", height: "auto", maxWidth: "300px" }}
                      />
            </div>
             { 
              profile.photo.map(function(data,i){
                 //   alert('photo index:'+i);
                  return  (
                    <div className="col-md-2 p-1" >
             
                    <img
                        //onclick={setImage(profile.photo[i])}
                        onClick={() => setImage(profile.photo[i])}
                        src={profile.photo[i]}
                        alt={profile.name}
                        className="rounded shadow"
                        style={{ width: "100%", height: "auto", maxWidth: "300px" }}
                      />
                       </div>

                    )

              })}
            
          </div>
         
        </div>

        <div className="col-md-8 profile_dtl" style={{overflow:"auto",height:"80vh"}}>
          <h2>{profile.name}</h2>
          <p className="text-muted">
            {profile.age} yrs | {profile.location}
          </p>
          <p><strong>Profession:</strong> {profile.profession.designation}</p>
          <p><strong>About:</strong> {profile.personality.about_myself}</p>
          <h4>Qualification:</h4>
           <p><strong>Education:</strong> {profile.education.highest_qualification}</p>
           <p><strong>Additional Qualifications:</strong>{(profile.education.additional_qualifications).join(', ')}</p>
           <p><strong>Collage:</strong>{profile.education.college}</p>
           <p><strong>School:</strong>{profile.education.school}</p>
           <h4>Profession:</h4>
           <p><strong>Designation:</strong> {profile.profession.designation}</p>
           <p><strong>Organization:</strong>{(profile.profession.organization)}</p>
           <p><strong>Experience:</strong>{profile.profession.experience_years}</p>
           <p><strong>Annual Income:</strong>{profile.profession.annual_income}</p>
       
           <h4>Family Details:</h4>
           <p><strong>Father's Name:</strong> {profile.family_details.father_name}</p>
           <p><strong>Father's Occupation:</strong> {profile.family_details.father_occupation}</p>
           <p><strong>Mother's Name:</strong> {profile.family_details.mother_name}</p>
           <p><strong>Father's Occupation:</strong> {profile.family_details.mother_occupation}</p>
          
            <div>
              <h5>Siblings:</h5>
              {profile.family_details.siblings && profile.family_details.siblings.length > 0 ? (
                <ul>
                  {profile.family_details.siblings.map((sibling, index) => (
                    <li key={index}>
                      <strong>{sibling.name}</strong> ({sibling.relation}) – {sibling.marital_status}, {sibling.profession}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No siblings data available.</p>
              )}
            </div>

              <p><strong>Family Type:</strong> {profile.family_details.family_type}</p>
              <p><strong>Family Values:</strong> {profile.family_details.family_values}</p>
              <p><strong>Native Place:</strong> {profile.family_details.native_place}</p>
         
              <h4>Health Details:</h4>
           <p><strong>Diet:</strong> {profile.health_details.diet}</p>
           <p><strong>Smoking:</strong> {profile.health_details.smoking}</p>
           <p><strong>Drinking:</strong> {profile.health_details.drinking}</p>
           <p><strong>Medical Condition:</strong> {profile.health_details.medical_conditions}</p>
             <p><strong>Fitness Routine:</strong> {profile.health_details.fitness_routine}</p>

              <h4>Interests:</h4>
           <p><strong>Hobbies:</strong> {(profile.interests.hobbies).join(', ')}</p>
           <p><strong>Favourite Music:</strong> {(profile.interests.favourite_music).join(', ')}</p>
           <p><strong>Favourite Movies:</strong> {(profile.interests.favourite_movies).join(', ')}</p>
           <p><strong>Sports:</strong> {(profile.interests.sports).join(', ')}</p>
            <p><strong>Reading:</strong> {(profile.interests.reading).join(', ')}</p>

{/* 
                <h4>Interests:</h4>
           <p><strong>Hobbies:</strong> {(profile.interests.hobbies).join(', ')}</p>
           <p><strong>Favourite Music:</strong> {(profile.interests.favourite_music).join(', ')}</p>
           <p><strong>Favourite Movies:</strong> {(profile.interests.favourite_movies).join(', ')}</p>
           <p><strong>Sports:</strong> {(profile.interests.sports).join(', ')}</p>
            <p><strong>Reading:</strong> {(profile.interests.reading).join(', ')}</p> */}

            
              <h4>Personality:</h4>
           <p><strong>Traits:</strong> {(profile.personality.traits)}</p>
           <p><strong>Languages Known:</strong> {(profile.interests.languages_known)}</p>

              <h4>Preferences:</h4>
           <p><strong>Looking for :</strong> {(profile.preferences.looking_for)}</p>
           <p><strong>Age Ranges:</strong> {(profile.preferences.age_range)}</p>
           <p><strong>Height Preference:</strong> {(profile.preferences.height_preference)}</p>
           <p><strong>Martial Status:</strong> {(profile.preferences.marital_status)}</p>
            <p><strong>Education:</strong> {(profile.preferences.education)}</p>
             <p><strong>Occupation:</strong> {(profile.preferences.education)}</p>
              <p><strong>Location :</strong> {(profile.preferences.location)}</p>
               <p><strong>Expectations:</strong> {(profile.preferences.expectations)}</p>
          <button className="btn btn-success mt-3">💌 Send Interest</button>
        </div>
      </div>
    </div>
    </>
  );
}

export default ProfileDetails;
//  "preferences": {
//       "looking_for": "Female",
//       "age_range": "23 - 29",
//       "height_preference": "5'0\" - 5'6\"",
//       "marital_status": "Never Married",
//       "education": "Graduate or Postgraduate",
//       "occupation": "Any Professional",
//       "location": "Maharashtra or Gujarat",
//       "expectations": "A partner who values health, positivity, and togetherness."
//     },