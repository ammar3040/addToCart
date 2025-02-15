import React, { useState } from "react";

function AddToCart({ team, onRemove, onClose }) {
  const [Limit, setLimit] = useState(0); 

  const totalCost = team.reduce(
    (sum, person) => sum + person.salary * person.count,
    0
  );

  const Budget = totalCost <= Limit;

  return (
    <div style={{ width: "100%" }}>
      <hr style={{ marginTop: "100px" }} />
      <h1>TEAM</h1>
      <hr />
    
      <div style={{ marginBottom: "20px" }}>
        <label>Set Budget Limit: </label>
        <input
          type="tel"
          value={Limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          placeholder="Enter budget limit"
        />
      </div>

      <div style={{ width: "100%" }}>
        {team.map((person) => (
          <div
            key={person.id}
            style={{
              display: "flex",
              flexWrap: "wrap",
              borderBottom: "2px solid gray",
              borderRadius: "5%",
              paddingTop: "20px",
            }}
          >
            <div style={{ width: "30%" }}>
              <img src={person.img} alt={person.name} style={{ width: "100px" }} />
            </div>
            <div style={{ width: "40%" }}>
              <h3>{person.name}</h3>
              <p>{person.desc}</p>
            </div>
            <div style={{ width: "30%" }}>
              <p>${person.salary} x {person.count}</p>
              <button onClick={() => onRemove(person.id)}>Remove</button>
              <button onClick={() => onClose(person.id)}>Close</button>
            </div>
          </div>
        ))}
      </div>

      <h3 style={{ color: Budget ? "green" : "red" }}>
        Total Cost: ${totalCost}
      </h3>

      <p style={{ color: Budget ? "green" : "red", fontWeight: "bold" }}>
        {Limit != 0 &&
          (Budget? "The team is under budget.": "The team budget is exceeded!")}
      </p>
    </div>
  );
}

export default AddToCart;
