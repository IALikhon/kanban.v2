import { getServerSession } from "@/lib/get-session";
import Column from "./Column";
import { redirect } from "next/navigation";

const Appclient = async () => {
  const session = await getServerSession();
  const user = session?.user;

  if (!user) {
    redirect("/sign-in");
  }
  return (

      <div className="flex flex-wrap gap-4 md:flex-nowrap justify-between md:mx-20 p-10 bg-gray-900 min-h-screen">
        <Column state="New" />
        <Column state="On" />
        <Column state="Done" />
      </div>
  );
};

export default Appclient;
