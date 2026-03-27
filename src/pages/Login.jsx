import React from "react";
import { TextInput, PasswordInput, Button } from "@mantine/core";
import { useForm } from "@mantine/form";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();
    
  const loginForm = useForm({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
    },
  });

  //   login user
  const loginUser = async (values) => {
    try {
      const res = await axios.post("http://localhost:8000/auth/login", values);
      console.log(res.data);

      //store token to local storage
      localStorage.setItem("user", res.data.user.fullName);
      localStorage.setItem("token", res.data.token);

      alert("User Logged In Successfully.");
      loginForm.reset();
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Unregistered Email or Wrong Password.Try again.");
    }
  };

  return (
    <>
    <div className="container h-screen w-full flex justify-center items-center">
    <div data-aos="flip-right">
      <form onSubmit={loginForm.onSubmit(loginUser)} className=" border-2 rounded-xl h-96 w-96 p-4 ">
        <h1 className="text-center text-4xl font-bold text-black">Login</h1>
        <TextInput
          label="Email"
          placeholder="Email"
          {...loginForm.getInputProps("email")}
        />

        <PasswordInput
          label="Password"
          placeholder="Password"
          mt="md"
          {...loginForm.getInputProps("password")}
        />

        <Button fullWidth mt="xl" type="submit">
          Login
        </Button>

        

        <p className="text-center m-2">Don't have an accout?
            <Link to="/signup"><b>Register here</b></Link></p>
            
      </form>
      </div>
      </div>
    </>
  );
};

export default Login;



