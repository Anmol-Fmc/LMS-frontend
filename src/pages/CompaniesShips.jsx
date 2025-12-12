import React, { useState } from "react";
import "./../components/CompaniesShips/CompaniesShip.css";

function Companiesships() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    addressRegional: "",
    addressISM: "",
    role: "",
    typeOfShip: "",
    contactPerson: "",
    phoneNumber: "",
    email: "",
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.companyName.trim()) newErrors.companyName = "Company Name is required";
    if (!formData.addressRegional.trim()) newErrors.addressRegional = "Address (Regional) is required";
    if (!formData.addressISM.trim()) newErrors.addressISM = "Address (ISM) is required";
    if (!formData.role.trim()) newErrors.role = "Role is required";
    if (!formData.typeOfShip.trim()) newErrors.typeOfShip = "Type of Ship is required";
    if (!formData.contactPerson.trim()) newErrors.contactPerson = "Contact Person Name is required";
    if (!formData.phoneNumber.trim() || !/^[0-9]{7,15}$/.test(formData.phoneNumber))
      newErrors.phoneNumber = "Enter valid phone number";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Enter valid email ID";
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password.trim() || formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      alert("Company Added Successfully ✅");
      setFormData({
        companyName: "",
        addressRegional: "",
        addressISM: "",
        role: "",
        typeOfShip: "",
        contactPerson: "",
        phoneNumber: "",
        email: "",
        username: "",
        password: "",
      });
      setShowForm(false);
    }
  };

  return (
    <div className="companies-container">
      {!showForm ? (
        <div className="companies-header">
          <input
            type="text"
            placeholder="Search for organizations..."
            className="search-box"
          />
          <button className="add-company-btn" onClick={() => setShowForm(true)}>
            + Add New Company
          </button>
        </div>
      ) : (
        <div className="add-company-form-container">
          <h2 className="form-title">➕ Add Company</h2>
          <form className="add-company-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                />
                {errors.companyName && <p className="error">{errors.companyName}</p>}
              </div>
              <div className="form-group">
                <label>Address (Regional)</label>
                <input
                  type="text"
                  name="addressRegional"
                  value={formData.addressRegional}
                  onChange={handleChange}
                />
                {errors.addressRegional && <p className="error">{errors.addressRegional}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Address (ISM)</label>
                <input
                  type="text"
                  name="addressISM"
                  value={formData.addressISM}
                  onChange={handleChange}
                />
                {errors.addressISM && <p className="error">{errors.addressISM}</p>}
              </div>
              <div className="form-group">
                <label>Role</label>
                <select name="role" value={formData.role} onChange={handleChange}>
                  <option value="">-- Select Role --</option>
                  <option value="admin">Owner</option>
                  <option value="manager">Manager</option>
                  
                </select>
                {errors.role && <p className="error">{errors.role}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Type of Ship</label>
                <input
                  type="text"
                  name="typeOfShip"
                  value={formData.typeOfShip}
                  onChange={handleChange}
                />
                {errors.typeOfShip && <p className="error">{errors.typeOfShip}</p>}
              </div>
              <div className="form-group">
                <label>Contact Person Name</label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                />
                {errors.contactPerson && <p className="error">{errors.contactPerson}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
                {errors.phoneNumber && <p className="error">{errors.phoneNumber}</p>}
              </div>
              <div className="form-group">
                <label>Email ID</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <p className="error">{errors.email}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                />
                {errors.username && <p className="error">{errors.username}</p>}
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password && <p className="error">{errors.password}</p>}
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Add Company
            </button>

            <p className="back-link" onClick={() => setShowForm(false)}>
              🔙 Back to Company List
            </p>
          </form>
        </div>
      )}
    </div>
  );
}

export default Companiesships;