import Link from "next/link";
import "./registration.css";


export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header className="header">
        <h2>AIUB Registration</h2>

        <nav>
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </nav>
      </header>

      <main className="container">
        {children}
      </main>

      <footer className="footer">
        AIUB Course Registration System
      </footer>
    </div>
  );
}
