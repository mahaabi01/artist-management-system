import HeaderNavbar from "@/components/HeaderNavbar";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/options";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  return (
    <div>
      <HeaderNavbar />
      <div className="lg:container bg-gray-400">
        <h1>WELCOME :  {session && session.user!.name} !</h1>
        
      </div>
    </div>
  );
}
