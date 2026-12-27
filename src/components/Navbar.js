"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const { data: session } = authClient.useSession();

  if (!session) return null;

  const logOut = () => {
    const { error } = authClient.signOut();

    if (error) {
      alert(error.message || "Something went wrong");
      return;
    } else {
      router.push("/sign-in");
      router.refresh();
    }
  };
  return (
    <nav className="border-b">
      <div className="m-2 flex justify-between">
        <div className=" md:ml-10 text-xl capitalize ">{session.user.name}</div>
        <div>
          <Link
            href={"/sign-in"}
            className="p-2 mr-2 bg-blue-600 hover:bg-blue-500 rounded-md"
          >
            Sign In
          </Link>
          <Link
            href={"/sign-up"}
            className="p-2 mr-2 bg-green-600 hover:bg-green-500 rounded-md"
          >
            Sign Up
          </Link>

          {/* Log Out */}

          <button
            onClick={logOut}
            className="p-2 mr-2 bg-red-600 hover:bg-red-500 rounded-md"
          >
            Log Out
          </button>
        </div>
      </div>
    </nav>
  );
}
