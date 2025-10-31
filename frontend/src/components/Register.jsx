import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { apiPost } from "../api";

const Register = () => {
    let navigate = useNavigate
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await apiPost('/auth/register', form);

            const data = await response.json();
            if (data.success) {
                console.log("Registration successful!", data);
                navigate("/login");
            } else {
                console.error("Registration failed:", data.message);
            }
        } catch (error) {
            console.error("Error during registration:", error);
        }
    };

    return (
        <div className="w-full h-screen  mx-auto flex flex-col bg-orange-100 items-center justify-center">
            
            <form onSubmit={handleSubmit} className="w-xl border-2  text-orange-600  h-auto p-6 " >
            <h2 className="text-2xl font-bold text-center mb-6">
                Register Your Account
            </h2>
                <label className="m-2" >Username</label>
                <input
                    value={form.username}
                    onChange={handleChange}
                    name="username"
                    type="text"
                    className="border-2 border-amber-300 m-2 p-2 rounded-md w-full" />
                <br />
                <label className="m-2">Email</label>
                <input
                    value={form.email}
                    onChange={handleChange}
                    name="email"
                    type="email"
                    className="border-2 border-amber-300 m-2 p-2 rounded-md w-full" />
                <br />
                <label className="m-2">Password</label>
                <input
                    value={form.password}
                    onChange={handleChange}
                    type="password"
                    name="password"
                    className="border-2 border-amber-300 m-2 p-2 rounded-md w-full" />
                <br />
                <button type="submit" className="bg-amber-300 w-full p-2 rounded-md mt-4 hover:bg-amber-400">Register</button>

                <p className="mt-4 text-center text-amber-700">
                    Alredy have an account?{" "}
                    <button
                        onClick={() => navigate("/login")}
                        className="text-amber-500 hover:text-amber-600 font-medium"
                    >
                        Login here
                    </button>
                </p>

            </form>
        </div>
    )
}

export default Register
