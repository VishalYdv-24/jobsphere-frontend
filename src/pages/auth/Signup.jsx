import AuthLayout from "../../layouts/AuthLayouts.jsx";
import Input from "../../components/Input.jsx";
import Select from "../../components/Select.jsx";
import Button from "../../components/Button.jsx";
import { useState } from "react";
import { signupUser } from '../../api/auth.api.js';

export default function Signup() {
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await signupUser(formData);
      setSuccess(res.message || "Account created Successfully");
    } catch (err) {
      let message = "Signup Failed"
      if (typeof err == "object"){
        const firstKey = Object.keys(err)[0];
        const firstError = err[firstKey];

        if (Array.isArray(firstError)){
          message = firstError[0];
        }
      }

      setError(message)
      setSuccess("")
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Create Account
      </h2>

      <form className="flex flex-col gap-4 text-gray-800" onSubmit={handleSubmit}>

        <Input
          label="Username"
          name="username"
          placeholder="vishal@24"
          onChange={handleChange}
        />

        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="vishal24@gmail.com"
          onChange={handleChange}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="First Name"
          name="first_name" 
          placeholder="Vishal"
          onChange={handleChange}
          />
          <Input label="Last Name"
          name="last_name"
          placeholder="Yadav" 
          onChange={handleChange}
          />
        </div>

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          onChange={handleChange}
        />

        <Select label="Role" name="role" onChange={handleChange}>
          <option value="">Select Role</option>
          <option value="JOB_SEEKER">Job Seeker</option>
          <option value="RECRUITER">Recruiter</option>
        </Select>

        <Button disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </Button>
      </form>

      {error && (
        <p className="text-red-600 text-sm-mt-4">
          {error}
        </p>
      )}

      {success && (
        <p className="text-green-600 text-sm mt-4">
          {success}
        </p>
      )}
      
      <p className="text-sm text-gray-600 mt-4 text-center">
        Already have an account?{" "}
        <span className="text-indigo-600 font-medium cursor-pointer">
          Login
        </span>
      </p>
    </AuthLayout>
  );
}
