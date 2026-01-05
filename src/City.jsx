import { useState } from "react";
function City() {
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");

  return (
    <div>
      <h1>Gender</h1>

      {/* Radio Buttons */}
      <label>
        <input
          type="radio"
          value="male"
          checked={gender === "male"}
          onChange={(e) => setGender(e.target.value)}
        />
        Male
      </label>

      <label>
        <input
          type="radio"
          value="female"
          checked={gender === "female"}
          onChange={(e) => setGender(e.target.value)}
        />
        Female
      </label>

      <p>Selected Gender: {gender}</p>

      <hr />

      {/* Dropdown */}
      <h3>Select City</h3>

      <select
        value={city}
        onChange={(Event) => setCity(Event.target.value)}
      >
        <option value="">-- Select City --</option>
        <option value="pune">Pune</option>
        <option value="mumbai">Mumbai</option>
        <option value="delhi">Delhi</option>
      </select>

      <p>Selected City: {city}</p>
    </div>
  );
}

export default City;
