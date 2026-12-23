"use client";

import { useEffect, useState, type FormEvent } from "react";
import FormField from "./components/FormField";
import PassCard, { type PassDetails } from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import { ROUTES, SLOTS, validate, type FieldName, type FormValues } from "./validate";

const STORAGE_KEY = "transportPass";

const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const allTouched: Record<FieldName, boolean> = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirmPassword: true,
  terms: true,
};