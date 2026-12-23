"use client";

import { useState } from "react";

type Props = {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  options?: string[]; 
  error?: string;
  touched?: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
};

const baseClass =
  "w-full rounded-lg border bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2";

const stateClass = {
  normal: "border-gray-300 focus:ring-blue-500",
  error: "border-red-500 focus:ring-red-500",
  valid: "border-green-500 focus:ring-blue-500",
};