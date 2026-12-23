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