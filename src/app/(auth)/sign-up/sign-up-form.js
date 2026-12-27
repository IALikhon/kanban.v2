"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import z from "zod";

const signUpSchema = z.object({
  name: z.string().trim().min(1, { message: "Name too short" }),
  email: z.email({ message: "Email Needed" }).toLowerCase(),
  password: z
    .string()
    .min(8, { message: "Must be 8 charecters" })
    .max(16, { message: "Password too big" }),
});

export default function SignUpForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const router = useRouter();

  const formData = signUpSchema.safeParse(form);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(false);
    setLoading(true);

    const { name, email, password } = formData.data ;

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      callbackURL: "/",
    });

    if (error) {
      setError(error.message || "Something went wrong");
    } else {
      console.log("Sign Up Succsessful");
      (setForm({
        name: "",
        email: "",
        password: "",
      }),
        router.push("/"));
    }

    setLoading(false);
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="border w-sm p-8 rounded-md ">
        <h1>Sign-Up</h1>
        <h3 className="text-sm font-light">
          Enter your Information to sign up
        </h3>

        {/* Form Feild */}

        <form
          onSubmit={handleSubmit}
          className="my-4 space-y-4 font-medium text-sm"
        >
          {/* Name Feild */}

          <div className="flex flex-col gap-2">
            <label>Your Name</label>
            <input
              id="name"
              type="text"
              placeholder="Bond, James Bond"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              className="border p-2 rounded-md"
            />
          </div>

          {/* E-Mail Feild */}

          <div className="flex flex-col gap-2">
            <label>Your email</label>
            <input
              id="email"
              type="email"
              placeholder="Bond@mi6.com"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="border p-2 rounded-md"
            />
          </div>

          {/* Password Feild */}

          <div className="flex flex-col gap-2">
            <label>Enter Password</label>
            <input
              id="password"
              type="password"
              placeholder="*Password[A-Z/0-9/*-+\/]*"
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
              className="border p-2 rounded-md"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-600 py-2 w-full rounded-md mt-4"
          >
            {loading ? "Loading..." : "Sign Up"}
          </button>
        </form>
        {error && (
          <p className="text-red-600">{error} must be 8 charecters or more</p>
        )}
      </div>
    </div>
  );
}
