import { getStrength } from "../validate";

const barClass = {
  weak: "w-1/3 bg-red-500",
  medium: "w-2/3 bg-yellow-400",
  strong: "w-full bg-green-500",
};

export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div className={"h-full rounded-full transition-all " + barClass[strength]} />
      </div>
      <p className="mt-1 text-xs text-gray-500">Strength: {strength}</p>
    </div>
  );
}