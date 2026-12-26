"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import z from "zod";

const signInSchema = z.object({
  email: z.email().min(1, { message: "email needed" }),
  password: z
    .string()
    .max(16, { message: "Something went wrong" })
    .regex(/^[a-z]+$/),
});

export default function SignInForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const router = useRouter();

  const signInData = signInSchema.safeParse(form);

  const handleSubmit = (event) => {
    event.preventDefault();

    setError(false);
    setLoading(true);

    const {email, password} = signInData.data || "";

    const {error} = authClient.signIn.email({
      email,
      password,
      callbackURL: '/'
    })

    if(error){
      setError(error.message || 'Something went wrong')
    }else(
      setForm({
        email: "",
        password: "",
      }),
      router.push('/')
    )

    setLoading(false);
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="border w-sm p-8 rounded-md ">
        <h1>Sign-In</h1>
        <h3 className="text-sm font-light">
          Enter your Information to sign in
        </h3>

        {/* Form Feild */}

        <form
          onSubmit={handleSubmit}
          className="my-4 space-y-4 font-medium text-sm"
        >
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
              placeholder="*Password*"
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
            {loading ? "Loading..." : "Sign In"}
          </button>
        </form>
        {error && <p className="text-red-600">{error}</p>}
      </div>
    </div>
  );
}
