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
  
  function handleChange(name: FieldName, value: string | boolean) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(name: FieldName) {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(allTouched);
    if (Object.keys(validate(values)).length > 0) return;

    const newPass: PassDetails = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: Number(values.months),
    };
    setPass(newPass);
    // The password is never saved.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPass));
  }

  function handleReset() {
    setValues(emptyValues);
    setTouched({});
    setPass(null);
    localStorage.removeItem(STORAGE_KEY);
  }

 
  function fieldProps(name: Exclude<FieldName, "terms">) {
    return {
      name,
      value: values[name],
      error: errors[name],
      touched: touched[name],
      onChange: (value: string) => handleChange(name, value),
      onBlur: () => handleBlur(name),
    };
  }
  
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      {pass ? (
        <PassCard pass={pass} onReset={handleReset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-md"
        >
          <h1 className="mb-6 text-2xl font-bold text-gray-900">AIUB Transport Pass</h1>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label="Full Name" {...fieldProps("fullName")} />
            <FormField label="Student ID" placeholder="23-51234-1" {...fieldProps("studentId")} />
            <FormField
              label="AIUB Email"
              type="email"
              placeholder="name@student.aiub.edu"
              {...fieldProps("email")}
            />
            <FormField label="Mobile" type="tel" placeholder="017XXXXXXXX" {...fieldProps("mobile")} />
            <FormField label="Route" options={ROUTES} {...fieldProps("route")} />
            <FormField label="Months" type="number" placeholder="1 to 6" {...fieldProps("months")} />
            
            <fieldset className="md:col-span-2" onBlur={() => handleBlur("slot")}>
              <legend className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</legend>
              <div
                className={
                  !touched.slot
                    ? "flex flex-wrap gap-4 rounded-lg border border-gray-300 px-3 py-2"
                    : errors.slot
                      ? "flex flex-wrap gap-4 rounded-lg border border-red-500 px-3 py-2"
                      : "flex flex-wrap gap-4 rounded-lg border border-green-500 px-3 py-2"
                }
              >
                {SLOTS.map((slot) => (
                  <label key={slot} className="flex items-center gap-2 text-gray-900">
                    <input
                      type="radio"
                      name="slot"
                      value={slot}
                      checked={values.slot === slot}
                      onChange={() => handleChange("slot", slot)}
                    />
                    {slot}
                  </label>
                ))}
              </div>
              {touched.slot && errors.slot && (
                <p className="mt-1 text-sm text-red-600">{errors.slot}</p>
              )}
            </fieldset>
            
            <div>
              <FormField label="Password" type="password" {...fieldProps("password")} />
              <StrengthMeter password={values.password} />
            </div>
            <FormField label="Confirm Password" type="password" {...fieldProps("confirmPassword")} />

            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-gray-900">
                <input
                  type="checkbox"
                  name="terms"
                  checked={values.terms}
                  onChange={(e) => handleChange("terms", e.target.checked)}
                  onBlur={() => handleBlur("terms")}
                />
                I accept the transport rules
              </label>
              {touched.terms && errors.terms && (
                <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
              )}
            </div>
          </div>

          {errorCount > 0 && (
            <p className="mt-4 text-sm text-red-600">
              {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
            </p>
          )}

          <button
            type="submit"
            disabled={!isValid}
            className="mt-4 w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Apply
          </button>
        </form>
      )}
    </main>
  );
}