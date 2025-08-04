import React, { useEffect, useState } from "react";
import { FaGuitar } from "react-icons/fa";
import * as HttpClient from "./../utils/httpClient";
import { useEffect, useState } from "react";

export default function DashboardArtistCard() {
  const [artists, setArtists] = useState([]);

  const fetchArtists = () => {
    HttpClient.get("/artists", {}, true)
      .then((data) => {
        setArtists(data.data.artists);
      })
      .catch();
  };

  useEffect(() => {
    fetchArtists();
  }, []);

  return (
    <div className="flex justify-between bg-white rounded-[15px] p-6 border-slate-300 shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]">
      <div>
        <span className="text-[#666] font-bold text-[18px]">Artists</span>
        <h4 className="text-[#fac10f] font-bold text-[30px]">
          {artists?.length}
        </h4>
        <p className="text-[#666] font-light">
          <Link
            to="/admin/artists"
            className="btn bg-[#fac10f] text-black px-5 py-2"
          >
            View Details
          </Link>
        </p>
      </div>
      <div className="flex justify-center items-center w-[50px] h-[50px] rounded-full bg-[#fac10f] text-white text-xl">
        <FaGuitar />
      </div>
    </div>
  );
}
