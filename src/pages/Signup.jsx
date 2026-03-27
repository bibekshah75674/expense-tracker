import React from "react";
import { Button, TextInput,PasswordInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Signup = () => {
    const navigate = useNavigate();
    
  // Register Form
  const registerForm = useForm({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
    },
    validate: {
      fullName: (value) => (value.length < 2 ? "Name too short" : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
    },
  });

  //   register user
  const registerUser = async (values) => {
    try {
      const res = await axios.post(
        "http://localhost:8000/auth/register",
        values,
      );
      console.log(res.data);
      alert("User registered successfully.");
      registerForm.reset();
      navigate("/login");
    } catch (error) {
    alert("User with this email already exists.Log in instead.")
      console.log(error);
    }
  };
  return (
  <>
  <div className="container h-screen w-full flex justify-center items-center">
  <div className="container h-screen w-full flex flex-row justify-center items-center ">
  <div data-aos="flip-left">
  <form onSubmit={registerForm.onSubmit(registerUser)} className=" border-2 rounded-xl h-1/2 w-96 p-4 ">
    <h1 className="text-center text-4xl font-bold text-black">Register</h1>
                <TextInput
                  label="Name"
                  placeholder="Name"
                  {...registerForm.getInputProps("fullName")}
                  className="mt-2"
                />

                <TextInput
                  label="Email"
                  placeholder="Email"
                  mt="md"
                  {...registerForm.getInputProps("email")}
                />

                <PasswordInput
                  label="Password"
                  placeholder="Password"
                  mt="md"
                  {...registerForm.getInputProps("password")}
                />

                  <Button fullWidth mt="xl" type="submit">
                      Sign Up
                  </Button>

                  <p className="text-center m-2">Already have an accout?
                    <Link to="/login">
                    <b>Login Instead</b>
                    </Link>
                    </p>
              </form>
              </div>
              </div>
              </div>
  </>
  );
};

export default Signup;