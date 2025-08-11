import React from "react";

const FeaturesSection: React.FC = () => {
  return (
    <div
      style={{
        width: "100%", // Light grey background
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Yellow Background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: "0%",
          width: "20%",
          height: "50%",
          backgroundColor: "#19222b", // black background color
          zIndex: 1,
          transform: "translateY(-30px)", // Adjust placement
        }}
      ></div>

      {/* Image Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          marginBottom: "20px",
        
          gap: "20px",
        }}
      >
        {/* Images */}
        <img
          src="src/assets/historypic.png"
          alt="Spa Treatments Massage"
          style={{
            width: "22%",
            height: "150px",
            objectFit: "cover",
            borderRadius: "5px",
            zIndex: 100,
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        />
        <img
          src="src/assets/catpic.png"
          alt="1,800 Stray Cats"
          style={{
            width: "22%",
            height: "150px",
            background: "transparent",
            objectFit: "cover",
            overflow: "hidden",
            zIndex: 100,
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        />
        <img
          src="src/assets/timepic.png"
          alt="Fitness Rooms"
          style={{
            width: "22%",
            height: "150px",
            zIndex: 100,
            objectFit: "cover",
            borderRadius: "5px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        />
        <img
          src="src/assets/greenspacepic.png"
          alt="Dedicated Events Planner"
          style={{
            width: "22%",
            height: "150px",
            zIndex: 100,
            objectFit: "cover",
            borderRadius: "5px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        />
      </div>

      {/* Text Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          textAlign: "center",
          gap: "20px",
        }}
      >
        <div style={{ width: "22%" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>
          4 UNESCO HERITAGE SITES
          </h3>
          <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666" }}>
          Rabat is proud to host 4 UNESCO World Heritage Sites, including the Kasbah of the Udayas, Hassan Tower, Chellah, and the Royal Palace area.
          </p>
        </div>
        <div style={{ width: "22%" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>
          1,800 STRAY CATS
          </h3>
          <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666" }}>
          Rabat is home to an estimated 1,800 stray cats roaming its streets, adding a unique charm to the city's medinas and parks.
          </p>
        </div>
        <div style={{ width: "22%" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>
          1,200-YEAR HISTORY
          </h3>
          <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666" }}>
          Rabat’s history dates back over 1,200 years, with its origins rooted in the Almohad dynasty during the 12th century.
          </p>
        </div>
        <div style={{ width: "22%" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>
          88 HECTARES OF PARKS
          </h3>
          <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666" }}>
          The Bouregreg Riverfront and other green spaces cover approximately 88 hectares, making Rabat one of the greenest cities in Morocco.
          </p>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "0%",
          width: "20%",
          height: "50%",
          backgroundColor: "#19222b", // black background color
          zIndex: 1,
          transform: "translateY(-30px)", // Adjust placement
        }}
      ></div>
    </div>
  );
};

export default FeaturesSection;
