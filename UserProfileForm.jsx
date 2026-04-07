import { useReducer } from "react";
import "./UserProfileForm.css";

// Action Types
const ACTIONS = {
  UPDATE_FIELD: "UPDATE_FIELD",
  RESET_FORM: "RESET_FORM",
  SUBMIT_FORM: "SUBMIT_FORM",
};

// Initial State
const initialState = {
  Name: "",
  Email: "",
  Phone: "",
  Address: "",
  City: "",
  State: "",
  Country: "",
  ZipCode: "",
  DateOfBirth: "",
  Gender: "",
  Occupation: "",
  Website: "",
  Submitted: false,
};

// Reducer
function formReducer(state, action) {
  switch (action.type) {
    case ACTIONS.UPDATE_FIELD:
      return { ...state, [action.field]: action.value };
    case ACTIONS.RESET_FORM:
      return initialState;
    case ACTIONS.SUBMIT_FORM:
      return { ...state, submitted: true };
    default:
      return state;
  }
}

export default function UserProfileForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleChange = (field) => (e) =>
    dispatch({
      type: ACTIONS.UPDATE_FIELD,
      field,
      value: e.target.value,
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: ACTIONS.SUBMIT_FORM });
  };

  const handleReset = () =>
    dispatch({ type: ACTIONS.RESET_FORM });

  if (state.submitted) {
    return (
      <div className="page">
        <div className="success-card">
          <h2>Profile Submitted ✅</h2>

          <div className="summary">
            {Object.entries(state)
              .filter(([k]) => k !== "submitted")
              .map(([key, value]) => (
                value && (
                  <div key={key} className="row">
                    <span>{key}</span>
                    <span>{value}</span>
                  </div>
                )
              ))}
          </div>

          <button onClick={handleReset}>Fill Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <form className="form" onSubmit={handleSubmit}>

        <h2>User Profile</h2>

        <div className="grid">
          <input placeholder="Name" value={state.name} onChange={handleChange("Name")} /> <br />
          <input type="email" placeholder="Email" value={state.email} onChange={handleChange("email")} /> <br />
          <input placeholder="Phone" value={state.phone} onChange={handleChange("phone")} /> <br />  <br />
          <input placeholder="Address" value={state.address} onChange={handleChange("address")} />  <br />
          <input placeholder="City" value={state.city} onChange={handleChange("city")} />  <br />
          <input placeholder="State" value={state.state} onChange={handleChange("state")} />  <br />
          <input placeholder="Country" value={state.country} onChange={handleChange("country")} />  <br />
          <input placeholder="Zip Code" value={state.zipCode} onChange={handleChange("zipCode")} />  <br />
          <input type="date" value={state.dateOfBirth} onChange={handleChange("dateOfBirth")} />  <br />
          <select value={state.gender} onChange={handleChange("gender")}>  <br />
            <option value="">Select Gender</option> 
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>  <br />
          <input placeholder="Occupation" value={state.occupation} onChange={handleChange("occupation")} />  <br />
          <input placeholder="Website" value={state.website} onChange={handleChange("website")} />  <br />
        </div>

        <div className="buttons">
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="submit">Submit</button>
        </div>

      </form>
    </div>
  );
}