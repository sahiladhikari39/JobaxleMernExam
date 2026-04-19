import { useState } from "react";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validation
  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.email.includes("@"))
        newErrors.email = "Valid email required";
    }

    if (step === 2) {
      if (formData.password.length < 6)
        newErrors.password = "Password must be 6+ chars";

      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      alert("Form Submitted Successfully!");
      console.log(formData);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Multi-Step Form</h2>

      <form onSubmit={handleSubmit}>
        {/* STEP 1 */}
        {step === 1 && (
          <>
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
              />
              <p style={{ color: "red" }}>{errors.name}</p>
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              <p style={{ color: "red" }}>{errors.email}</p>
            </div>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              <p style={{ color: "red" }}>{errors.password}</p>
            </div>

            <div>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <p style={{ color: "red" }}>{errors.confirmPassword}</p>
            </div>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <h3>Review</h3>
            <p><b>Name:</b> {formData.name}</p>
            <p><b>Email:</b> {formData.email}</p>
          </div>
        )}

        {/* BUTTONS */}
        <div style={{ marginTop: "20px" }}>
          {step > 1 && <button onClick={prevStep}>Back</button>}

          {step < 3 && (
            <button type="button" onClick={nextStep}>
              Next
            </button>
          )}

          {step === 3 && <button type="submit">Submit</button>}
        </div>
      </form>
    </div>
  );
}

export default App;