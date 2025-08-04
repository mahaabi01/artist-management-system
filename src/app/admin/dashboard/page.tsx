// import React, { useState } from "react";
// import DashboardPanelCard from "@/components/DashboardPanelCard";
// import { FaUsers, FaGuitar, FaMusic } from "react-icons/fa";

// export default function DashboardPage() {
//   const [users, setUsers] = useState([]);
//   const [musics, setMusics] = useState([]);
//   const [artist, setArtists] = useState([]);
//   const panelItems = [
//     {
//       color: "#27ae60",
//       href: "/admin/user",
//       title: "Users",
//       counter: users.length,
//       icon: <FaUsers />,
//     },
//     {
//       color: "#ff9933",
//       href: "/admin/artist",
//       title: "Artists",
//       counter: artist.length,
//       icon: <FaGuitar />,
//     },
//     {
//       color: "#ff3333",
//       href: "/admin/music",
//       title: "Musics",
//       counter: musics.length,
//       icon: <FaMusic />,
//     },
//   ];

//   return (
//     <div className="grid grid-cols-12 gap-[30px]">
//       {panelItems.map((item, index) => {
//         return (
//           <div key={index} className="col-span-4">
//             <DashboardPanelCard
//               color={item.color}
//               title={item.title}
//               counter={item.counter}
//               href={item.href}
//               icon={item.icon}
//             />
//           </div>
//         );
//       })}
//     </div>
//   );
// }

import React from "react";
import UserCard from "./partials/UserCard";
import MusicCard from "./partials/MusicCard";
import ArtistCard from "./partials/ArtistCard";

export default function DashboardPage() {
  // const panelItems = [
  //   { color: "", href: "", title: "Users", counter: users.length, icon :  <FaUsers /> },
  //   { color: "#27ae60", href: "/admin/artist", title: "Artists", counter: artists.length, icon :  <FaGuitar /> },
  //   { color: "#27ae60", href: "/admin/music", title: "Musics", counter: musics.length, icon :  < FaMusic/> },
  // ]

  return (
    <div className="grid grid-cols-12 gap-[30px]">
      <div className="col-span-4">
        <UserCard />
      </div>

      <div className="col-span-4">
        <MusicCard />
      </div>

      <div className="col-span-4">
        <ArtistCard />
      </div>
    </div>
  );
}
