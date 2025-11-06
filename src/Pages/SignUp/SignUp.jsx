import React, { use, useState } from "react";
import { AuthContext } from "../../Auth/AuthContext";
import { FcGoogle } from "react-icons/fc";

const SignUp = () => {
  const { creatUser, googleLogin } = use(AuthContext);
  const [error, setError] = useState("");
  const handleSignUp = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    const displaynName = event.target.name.value;
    const photoURL = event.target.photoURL.value;
    console.log("baa baa black sheep", email, password, displaynName, photoURL);
    setError("");
    creatUser(email, password)
      .then((result) => {
        event.target.reset();
        console.log(result.user);
      })
      .catch((err) => {
        setError(err.messsage);
        console.log("now error", err);
      });
  };
  const handleGoogleLogin = () => {
    googleLogin()
      .then((result) => {
        console.log(result.user);
        const newUser = {
          name: result.user.displaynName,
          email: result.user.email,
          image: result.user.photoURL,
        };
        fetch("http://localhost:3000/users", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after loading database", data);
          });
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Sign Up now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleSignUp}>
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label">User Name</label>
                <input
                  type="text"
                  className="input"
                  name="name"
                  placeholder="User name"
                />
                <label className="label">Photo</label>
                <input
                  type="text"
                  className="input"
                  name="photoURL"
                  placeholder="photo url"
                />
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  name="email"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  name="password"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>

                <button type="submit" className="btn btn-neutral mt-4">
                  Sign Up
                </button>
              </fieldset>
              <div>
                <p>------or------</p>
                <button onClick={handleGoogleLogin} className="btn mt-4">
                  <FcGoogle /> Continue with Google
                </button>
              </div>
              <div>{error && <p>{error}</p>}</div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
