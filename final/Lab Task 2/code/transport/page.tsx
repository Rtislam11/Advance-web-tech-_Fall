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

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [pass, setPass] = useState<PassDetails | null>(null);

 
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setPass(JSON.parse(saved));
  }, []);

  
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  
  const errorCount = (Object.keys(errors) as FieldName[]).filter(
    (name) => touched[name]
  ).length;