import Navbar from "../components/Navbar";

export default function ComingSoon() {
  return (
    <div className="w-full min-h-screen bg-black">
      <Navbar />
      <main className="coming-soon">
        <h1>Coming Soon 🚧</h1>
        <p>We're building something awesome. Stay tuned.</p>
      </main>
    </div>
  );
}
