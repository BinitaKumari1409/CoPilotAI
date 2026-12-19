
import { useState } from "react";
import "./App.css";
import WorkloadForm from "./components/WorkloadForm";

function App() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    alert("Thank you! We will keep you updated.");
    setEmail("");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>CostPilot<span>AI</span></h2>
        <a href="#analyze">Analyze Usage</a>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <p className="tagline">AI COST OPTIMIZATION PLATFORM</p>

          <h1>
            Reduce Your AI Costs.
            <br />
            <span>Not Your Quality.</span>
          </h1>

          <p className="description">
            Analyze your LLM usage, discover cheaper AI models,
            and optimize your monthly API spending.
          </p>

          <a href="#analyze" className="primary-btn">
            Start Optimizing →
          </a>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h2>6+</h2>
            <p>AI Providers</p>
          </div>

          <div className="stat-card">
            <h2>24/7</h2>
            <p>Cost Insights</p>
          </div>

          <div className="stat-card">
            <h2>20%</h2>
            <p>Potential Discount</p>
          </div>
        </div>

        <section className="email-section" id="analyze">
          <WorkloadForm />

          <div className="email-box">
            <h2>Get Early Access</h2>
            <p>Enter your email to receive product updates.</p>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Join Now</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        © 2026 CostPilotAI. Built to optimize AI costs.
      </footer>
    </div>
  );
}

export default App;
