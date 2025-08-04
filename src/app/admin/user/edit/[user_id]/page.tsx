"use client";
import { baseUrl } from "@/utils/baseURL";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { showError } from "@/utils/notify";
import { handleError } from "@/utils/errorsHandle";
import { useRouter } from "next/navigation";

interface Props {
  params: {
    user_id: string;
  };
}

export default function editUser({params:  {user_id}}: Props) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const fetchUserById = () => {
    axios
      .get(`${baseUrl.local}/users/${user_id}`)
      .then((res) => {
        setFormData(res.data.user);
      })
      .catch((err) => {
        showError(err);
      });
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const editUser = (e: any) => {
    e.preventDefault();

    axios
      .put(`${baseUrl.local}users/${user_id}`, formData)
      .then((res) => {
        showSuccess("User updated successfully!");

        router.push("/admin/user");
      })
      .catch((err) => {
        showError(handleError(err));
      });

    //clear form
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "",
    });
  };

  useEffect(() => {
    fetchUserById();
  }, []);

  return (
    <div>
      <h1 className="mb-[30px] pb-2 border-b-2 text-[30px] font-bold">
        Edit User
      </h1>
      <form onSubmit={editUser}>
        <div className="col-span-1">
          <label htmlFor="nameField">Name</label>
          <input
            type="text"
            name="name"
            onChange={handleChange}
            value={formData?.name}
            id="nameField"
            className="w-full py-3 px-5 border border-[#666]"
            placeholder="Enter Name"
          />
        </div>

        <div className="col-span-1">
          <label htmlFor="emailField">Email</label>
          <input
            type="text"
            name="email"
            onChange={handleChange}
            value={formData?.email}
            id="nameField"
            className="w-full py-3 px-5 border border-[#666]"
            placeholder="Enter Email"
          />
        </div>

        <div className="col-span-1">
          <label htmlFor="roleField">Role</label>
          <select
            name="role"
            id="roleField"
            onChange={handleChange}
            value={formData?.role}
            className="w-full py-3 px-5 border border-[#666]"
          >
            <option value="ADMIN">ADMIN</option>
            <option value="ARTIST_MANAGER">ARTIST_MANGER</option>
            <option value="USER">USER</option>
          </select>
        </div>
        <div className="col-span-2">
          <button type="submit" className="btn btn-success text-white">
            Update User
          </button>
        </div>
      </form>
    </div>
  );
}
