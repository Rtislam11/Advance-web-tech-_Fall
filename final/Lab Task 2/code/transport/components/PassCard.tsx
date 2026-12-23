const FEE_PER_MONTH = 1500;

export type PassDetails = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
};

type Props = {
  pass: PassDetails;
  onReset: () => void;
};

export default function PassCard({ pass, onReset }: Props) {
  const rows = [
    ["Name", pass.fullName],
    ["Student ID", pass.studentId],
    ["Route", pass.route],
    ["Pickup slot", pass.slot],
    ["Months", pass.months],
  ];

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 shadow-lg">
      <h1 className="mb-4 text-2xl font-bold text-gray-900">Transport pass confirmed</h1>

      <dl className="space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-right font-medium text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>