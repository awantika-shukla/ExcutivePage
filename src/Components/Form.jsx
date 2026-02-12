import React from "react";

import { useState } from "react";

export default function BookCallForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    city: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const states = [
    "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
    "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
    "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya",
    "Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim",
    "Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand",
    "West Bengal"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("https://api.restful-api.dev/objects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      setMessage("Form submitted successfully ✅");
      setFormData({ name:"", email:"", phone:"", state:"", city:"" });
    } catch {
      setMessage("Failed to submit ❌");
    }

    setLoading(false);
  };

  return (
    <div className="p-4 md:p-14  rounded-3xl w-full max-w-2xl mx-auto ">


      {/* TEXT ABOVE FORM */}
      <div className="text-center pr-12 mb-6 md:ml-8 lg:ml-10">
        <h2 className="text-4xl font-bold text-black md:text-4xl lg:text-5xl">
          Own the Future
        </h2>
        <p className="text-gray-500 text-xl md:text-sm mt-2">
          Bring USA’s Global Preschool Experience <br />
          to Your City
        </p>
      </div>
    
    <form onSubmit={handleSubmit}>
        <div className="bg-white border-2 border-gray-200 rounded-xl p-5 space-y-4 md:w-75 lg:w-120">
          <label className=" block text-sm font-medium mb-1" >Full Name <span className=" text-grey-500"> *</span></label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 "
            required
          />
          
          <label className=" block text-sm font-medium mb-1" >Email Address <span className="text-grey-500"> *</span></label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full px-4 py-2 rounded-lg border-2 border-gray-200  "
            required
          />
          <label className=" block text-sm font-medium mb-1">Mobile Number <span className="text-grey-500"> *</span></label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 "
            required
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ">
            <div>
              <label className="block text-sm font-medium mb-1">State <span className="text-grey-500">*</span>
            </label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="px-3 min-w-0  py-2 rounded-lg border-2 border-gray-200 "
              required
            >
              <option value="">State</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
              </div>
                 
                 
              <div>
                <label className="block text-sm font-medium mb-1 ">
                  City <span className="text-grey-500">*</span>
              </label>
             
             <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              className="px-6  w-full py-2 rounded-lg border-2 border-gray-200 "
              required
            />
            </div>
            </div>
              
              <div className="flex justify-center mt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full text-center  bg-black text-white py-2 rounded-lg font-semibold disabled:opacity-60"
              >
            {loading ? "Submitting..." : "Submit"}
          </button>
          </div>

          {message && (
            <p className="text-center text-sm mt-2">
              {message}
            </p>
          )}
        </div>
    </form>
    </div>
  );
}
