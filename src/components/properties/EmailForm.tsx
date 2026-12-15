"use client";
import React, { useState } from "react";
import Image from "next/image";
import Input from "../ui/Input";

interface InputValues {
  email: string;
  name: string;
  phone: string;
  message: string;
}

export default function EmailForm() {
  const [values, setValues] = useState({
    email: "",
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <div>
      <div className="sticky top-28 rounded-xl border border-black/5 bg-card p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <Image
            src="/images/avatar.png"
            alt="User"
            width={50}
            height={50}
            className="object-cover rounded-full"
          />

          <div>
            <h3 className="text-xl font-bold text-text">sarah jonson</h3>
            <p className="text-text/60">Property agent</p>
          </div>
        </div>
        <div className="mt-8 space-y-4">
          <Input
            onChange={handleChange}
            id="contact-name"
            label="Your Name"
            name="name"
            value={values.name}
          />
        </div>
      </div>
    </div>
  );
}
