import { useEffect, useState } from "react";
import SharedReport from "./SharedReport";
import {
  optimizeWorkloads,
  getTopModelAlternatives,
} from "./optimizer";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Zap,
  Plus,
  Trash2,
  TrendingDown,
  DollarSign,
  Activity,
} from "lucide-react";
import { models } from "./data/models";
import {
  calculateTotalCost,
  calculateTotalBatchSavings,
  calculateTotalCacheSavings,
} from "./costEngine";
import "./App.css";
import LeadForm from "./LeadForm";

type Workload = {
  batchEligiblePercent: number;
  id: number;
  name: string;
  task: string;
  qualityRequirement: "high" | "medium" | "low";
  repeatedPrefixPercent: number;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
];

const initialWorkloads: Workload[] = [
  {
    batchEligiblePercent: 20,
    id: 1,
    name: "Customer Support",
    task: "Customer support responses",
    qualityRequirement: "high",
    repeatedPrefixPercent: 30,
    provider: "OpenAI",
    model: "GPT-4o",
    requests: 10000,
    inputTokens: 1000,
    outputTokens: 500,
  },
];

function Dashboard() {
  const [shareUrl, setShareUrl] = useState("");
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState("");

  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try {
      const saved = localStorage.getItem("tokentrim-workloads");

      if (!saved) return initialWorkloads;

      const parsed = JSON.parse(saved);

      return parsed.map((item: Partial<Workload>) => ({
        ...initialWorkloads[0],
        ...item,
        task: item.task ?? "General AI task",
        qualityRequirement: item.qualityRequirement ?? "medium",
        repeatedPrefixPercent: item.repeatedPrefixPercent ?? 0,
        batchEligiblePercent: item.batchEligiblePercent ?? 0,
      }));
    } catch {
      return initialWorkloads;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "tokentrim-workloads",
      JSON.stringify(workloads)
    );
  }, [workloads]);

  const addWorkload = () => {
    setWorkloads((current) => [
      ...current,
      {
        batchEligiblePercent: 20,
        id: Date.now(),
        name: "New Workload",
        task: "General AI task",
        qualityRequirement: "medium",
        repeatedPrefixPercent: 0,
        provider: "OpenAI",
        model: "GPT-4o",
        requests: 1000,
        inputTokens: 1000,
        outputTokens: 500,
      },
    ]);
  };

  const updateWorkload = (
    id: number,
    field: keyof Workload,
    value: string | number
  ) => {
    setWorkloads((current) =>
      current.map((item) => {
        if (item.id !== id) return item;

        const updated = { ...item, [field]: value };

        if (field === "provider") {
          const firstModel = models.find(
            (model) => model.provider === value
          );

          updated.model = firstModel?.name ?? "";
        }

        return updated;
      })
    );
  };

  const removeWorkload = (id: number) => {
    setWorkloads((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const currentCost = calculateTotalCost(workloads);
  const batchSavings = calculateTotalBatchSavings(workloads);
  const cacheSavings = calculateTotalCacheSavings(workloads);

  const optimizationResults = optimizeWorkloads(workloads);

  const topAlternatives = workloads.map((workload) => ({
    workloadId: workload.id,
    workloadName: workload.name,
    alternatives: getTopModelAlternatives(workload),
  }));

  const savings = optimizationResults.reduce(
    (total, result) => total + result.monthlySavings,
    0
  );

  const optimizedCost = Math.max(0, currentCost - savings);

  // Generate a shareable report using the backend API.
  const handleShareReport = async () => {
    setSharing(true);
    setShareError("");
    setShareUrl("");

    try {
       const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentMonthlyCost: currentCost,
          optimizedMonthlyCost: optimizedCost,
          monthlySavings: savings,
          annualSavings: savings * 12,
          workloads: optimizationResults.map((item) => ({
            currentModel: item.currentModel,
            recommendedModel:
              item.recommendedModel ?? item.currentModel,
            currentCost: item.currentCost,
            optimizedCost: item.recommendedCost,
            savings: item.monthlySavings,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not create report."
        );
      }

      const url = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/r/${encodeURIComponent(data.shareId)}`;


      setShareUrl(url);
    } catch (error) {
      setShareError(
        error instanceof Error
          ? error.message
          : "Unable to create share link."
      );
    } finally {
      setSharing(false);
    }
  };

  const getAvailableModels = (provider: string) =>
    models.filter((model) => model.provider === provider);

  const formatCurrency = (amount: number) =>
    `$${amount.toFixed(2)}`;

  const chartData = optimizationResults.map((result) => ({
    name: result.workloadName,
    "Current Cost": Number(result.currentCost.toFixed(2)),
    "Optimized Cost": Number(result.recommendedCost.toFixed(2)),
  }));

  return (
    <div className="app">
      <aside className="sidebar">
       <div className="brand">
  <div className="brand-icon">
    <svg
      width="38"
      height="38"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TokenTrim logo"
      role="img"
    >
      <defs>
        <linearGradient id="tokenGradient" x1="4" y1="4" x2="44" y2="44">
          <stop offset="0%" stopColor="#654bd9" />
          <stop offset="100%" stopColor="#168cce" />
        </linearGradient>
      </defs>

      <path
        d="M8 10H39L34 17H13V39L7 43V16L8 10Z"
        fill="url(#tokenGradient)"
      />
      <path
        d="M16 25H22V37H16V25Z"
        fill="#19b99a"
      />
      <path
        d="M25 20H31V37H25V20Z"
        fill="#19b99a"
      />
      <path
        d="M34 14H40V37H34V14Z"
        fill="#19b99a"
      />
      <path
        d="M5 29C12 20 23 12 41 9"
        stroke="url(#tokenGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  </div>

  <span className="brand-name">
    Token<span>Trim</span>
  </span>
</div>

        <p className="nav-label">WORKSPACE</p>
        <div className="nav-item active">Dashboard</div>
        <div className="nav-item">Cost Analysis</div>
        <div className="nav-item">Model Comparison</div>
        <div className="nav-item">Reports</div>

        <div className="sidebar-bottom">
          <div className="avatar">SK</div>
          <div>
            <strong>My Workspace</strong>
            <small>Free Plan</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Workspace / Dashboard</span>
          <span className="status">● All systems operational</span>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">LLM COST OPTIMIZATION</p>
            <h1>Optimize your AI spending.</h1>
            <p className="subtitle">
              Understand your LLM usage and discover smarter ways to reduce costs.
            </p>
          </div>

          <button className="primary-btn" onClick={addWorkload}>
            <Plus size={18} /> Add workload
          </button>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-heading">
              Current monthly cost
              <DollarSign size={18} />
            </div>
            <h2>{formatCurrency(currentCost)}</h2>
            <small>Based on selected model pricing</small>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              Optimized monthly cost
              <TrendingDown size={18} />
            </div>
            <h2>{formatCurrency(optimizedCost)}</h2>
            <small>Estimated after model optimization</small>
          </div>

          <div className="stat-card highlight">
            <div className="stat-heading">
              Potential savings
              <Activity size={18} />
            </div>
            <h2>{formatCurrency(savings)}</h2>
            <small>Estimated monthly savings</small>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              Batch processing savings
              <Activity size={18} />
            </div>
            <h2>{formatCurrency(batchSavings)}</h2>
            <small>
              Estimated using a 50% batch discount assumption
            </small>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              Prompt caching savings
              <Activity size={18} />
            </div>
            <h2>{formatCurrency(cacheSavings)}</h2>
            <small>
              Estimated from repeated prompt prefixes
            </small>
          </div>
        </section>

        <section className="panel optimization-panel">
          <div className="panel-header">
            <div>
              <h2>Optimization recommendations</h2>
              <p>
                Cheaper model alternatives based on listed token prices.
              </p>
            </div>
            <span className="optimization-tag">COST ANALYSIS</span>
          </div>

          {optimizationResults.map((result) => (
            <div className="recommendation" key={result.workloadId}>
              <div>
                <strong>{result.workloadName}</strong>
                <p>
                  {result.currentModel} →{" "}
                  {result.recommendedModel ?? "No alternative found"}
                </p>
                <small>{result.reason}</small>
              </div>

              <div className="recommendation-cost">
                <strong>{formatCurrency(result.monthlySavings)}</strong>
                <small>Potential monthly savings</small>
              </div>
            </div>
          ))}

          <div className="optimization-total">
            <span>Total estimated monthly savings</span>
            <strong>{formatCurrency(savings)}</strong>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Cost comparison</h2>
              <p>
                Current vs optimized monthly spending by workload.
              </p>
            </div>
          </div>

          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    `$${Number(value).toFixed(2)}`
                  }
                />
                <Legend />
                <Bar
                  dataKey="Current Cost"
                  fill="#8b95a7"
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="Optimized Cost"
                  fill="#654bd9"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Monthly cost breakdown</h2>
              <p>
                Compare estimated costs for each configured workload.
              </p>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{ width: "100%", borderCollapse: "collapse" }}
            >
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px" }}>
                    Workload
                  </th>
                  <th style={{ textAlign: "right", padding: "12px" }}>
                    Current
                  </th>
                  <th style={{ textAlign: "right", padding: "12px" }}>
                    Optimized
                  </th>
                  <th style={{ textAlign: "right", padding: "12px" }}>
                    Savings
                  </th>
                </tr>
              </thead>

              <tbody>
                {optimizationResults.map((result) => (
                  <tr key={result.workloadId}>
                    <td style={{ padding: "12px" }}>
                      <strong>{result.workloadName}</strong>
                      <small
                        style={{
                          display: "block",
                          color: "#8791a2",
                        }}
                      >
                        {result.currentModel}
                        {result.recommendedModel
                          ? ` → ${result.recommendedModel}`
                          : ""}
                      </small>
                    </td>

                    <td style={{ textAlign: "right", padding: "12px" }}>
                      {formatCurrency(result.currentCost)}
                    </td>

                    <td style={{ textAlign: "right", padding: "12px" }}>
                      {formatCurrency(result.recommendedCost)}
                    </td>

                    <td
                      style={{
                        textAlign: "right",
                        padding: "12px",
                        color: "#15966a",
                        fontWeight: 700,
                      }}
                    >
                      {formatCurrency(result.monthlySavings)}
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr>
                  <td style={{ padding: "12px", fontWeight: 700 }}>
                    Total
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "12px",
                      fontWeight: 700,
                    }}
                  >
                    {formatCurrency(currentCost)}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "12px",
                      fontWeight: 700,
                    }}
                  >
                    {formatCurrency(optimizedCost)}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "12px",
                      fontWeight: 700,
                      color: "#15966a",
                    }}
                  >
                    {formatCurrency(savings)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
                <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Top 3 Model Alternatives</h2>
              <p>
                Compare lower-cost models that meet your selected quality tier.
                Estimates use the configured model prices.
              </p>
            </div>
          </div>

          {topAlternatives.map((item) => (
            <div
              key={item.workloadId}
              style={{ marginBottom: "24px" }}
            >
              <h3>{item.workloadName}</h3>

              {item.alternatives.length === 0 ? (
                <p>
                  No cheaper alternatives found for this quality tier.
                </p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                    }}
                  >
                    <thead>
                      <tr>
                        <th style={{ textAlign: "left", padding: "10px" }}>
                          Provider
                        </th>
                        <th style={{ textAlign: "left", padding: "10px" }}>
                          Model
                        </th>
                        <th style={{ textAlign: "left", padding: "10px" }}>
                          Status
                        </th>
                        <th style={{ textAlign: "left", padding: "10px" }}>
                          Pricing
                        </th>
                        <th style={{ textAlign: "right", padding: "10px" }}>
                          Monthly Cost
                        </th>
                        <th style={{ textAlign: "right", padding: "10px" }}>
                          Monthly Savings
                        </th>
                        <th style={{ textAlign: "right", padding: "10px" }}>
                          Annual Savings
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {item.alternatives.map((alternative) => {
                        const modelInfo = models.find(
                          (model) =>
                            model.provider === alternative.provider &&
                            model.name === alternative.model
                        );

                        return (
                          <tr
                            key={`${alternative.provider}-${alternative.model}`}
                          >
                            <td style={{ padding: "10px" }}>
                              {alternative.provider}
                            </td>

                            <td style={{ padding: "10px" }}>
                              {alternative.model}
                            </td>

                            <td style={{ padding: "10px" }}>
                              {modelInfo?.status === "current"
                                ? "Current"
                                : "Legacy"}
                            </td>

                            <td style={{ padding: "10px" }}>
                              {modelInfo?.pricingVerified
                                ? "Verified"
                                : "Unverified"}
                            </td>

                            <td
                              style={{
                                textAlign: "right",
                                padding: "10px",
                              }}
                            >
                              {formatCurrency(alternative.monthlyCost)}
                            </td>

                            <td
                              style={{
                                textAlign: "right",
                                padding: "10px",
                                color: "#15966a",
                              }}
                            >
                              {formatCurrency(alternative.monthlySavings)}
                            </td>

                            <td
                              style={{
                                textAlign: "right",
                                padding: "10px",
                                color: "#15966a",
                              }}
                            >
                              {formatCurrency(alternative.annualSavings)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}

          <p style={{ color: "#8791a2", fontSize: "12px" }}>
            Model quality tiers are manually assigned estimates, not
            verified benchmark results. Validate model output quality
            before switching.
          </p>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Your workloads</h2>
              <p>
                Configure the AI workloads you want to optimize.
              </p>
            </div>

            <button
              className="secondary-btn"
              onClick={addWorkload}
            >
              <Plus size={16} /> Add workload
            </button>
          </div>

          {workloads.length === 0 && (
            <p className="subtitle">
              No workloads added yet. Click Add workload to begin.
            </p>
          )}

          {workloads.map((item) => {
            const availableModels = getAvailableModels(item.provider);

            return (
              <div className="workload" key={item.id}>
                <div className="workload-title">
                  <input
                    value={item.name}
                    onChange={(e) =>
                      updateWorkload(item.id, "name", e.target.value)
                    }
                    aria-label="Workload name"
                  />

                  <button
                    className="delete-btn"
                    onClick={() => removeWorkload(item.id)}
                    aria-label="Delete workload"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="form-grid">
                  <label>
                    Task description
                    <input
                      value={item.task}
                      onChange={(e) =>
                        updateWorkload(item.id, "task", e.target.value)
                      }
                      placeholder="e.g. Customer support"
                    />
                  </label>

                  <label>
                    Quality requirement
                    <select
                      value={item.qualityRequirement}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "qualityRequirement",
                          e.target.value
                        )
                      }
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </label>

                  <label>
                    Repeated prefix (%)
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={item.repeatedPrefixPercent}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "repeatedPrefixPercent",
                          Math.min(
                            100,
                            Math.max(0, Number(e.target.value))
                          )
                        )
                      }
                    />
                  </label>

                  <label>
                    Batch eligible (%)
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={item.batchEligiblePercent}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "batchEligiblePercent",
                          Math.min(
                            100,
                            Math.max(0, Number(e.target.value))
                          )
                        )
                      }
                    />
                  </label>

                  <label>
                    Provider
                    <select
                      value={item.provider}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "provider",
                          e.target.value
                        )
                      }
                    >
                      {providers.map((provider) => (
                        <option key={provider} value={provider}>
                          {provider}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Model
                    <select
                      value={item.model}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "model",
                          e.target.value
                        )
                      }
                    >
                      {availableModels.map((model) => (
                        <option key={model.id} value={model.name}>
                          {model.name} ({model.tier}) -{" "}
                          {model.status === "current"
                            ? "Current"
                            : "Legacy"}
                          {!model.pricingVerified
                            ? " | Pricing unverified"
                            : ""}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Monthly requests
                    <input
                      type="number"
                      min="0"
                      value={item.requests}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "requests",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                    />
                  </label>

                  <label>
                    Input tokens / request
                    <input
                      type="number"
                      min="0"
                      value={item.inputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "inputTokens",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                    />
                  </label>

                  <label>
                    Output tokens / request
                    <input
                      type="number"
                      min="0"
                      value={item.outputTokens}
                      onChange={(e) =>
                        updateWorkload(
                          item.id,
                          "outputTokens",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            );
          })}

          <div className="panel-footer">
            <span>
              {workloads.length} workload(s) configured
            </span>

            <button
              className="primary-btn"
              onClick={() =>
                alert(
                  `Current estimated monthly cost: ${formatCurrency(
                    currentCost
                  )}`
                )
              }
            >
              <Zap size={17} /> Analyze costs
            </button>
          </div>
        </section>

        {/* Shareable cost report */}
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Share Cost Report</h2>
              <p>
                Create a shareable snapshot of your LLM cost optimization
                results. Personal workload names are not included.
              </p>
            </div>
          </div>

          <button
            className="primary-btn"
            onClick={handleShareReport}
            disabled={sharing || workloads.length === 0}
          >
            {sharing ? "Generating..." : "Generate Share Link"}
          </button>

          {shareUrl && (
            <div style={{ marginTop: "16px" }}>
              <p>Report link created successfully:</p>

              <a href={shareUrl}>{shareUrl}</a>

              <button
                className="secondary-btn"
                style={{ marginLeft: "12px" }}
                onClick={() => {
                  void navigator.clipboard.writeText(shareUrl).then(
                    () => alert("Share link copied."),
                    () =>
                      alert(
                        "Copy failed. Please copy the link manually."
                      )
                  );
                }}
              >
                Copy Link
              </button>
            </div>
          )}

          {shareError && (
            <p
              role="alert"
              style={{ color: "#dc2626", marginTop: "12px" }}
            >
              {shareError}
            </p>
          )}
        </section>

        <LeadForm />

        <footer>
          TokenTrim · LLM Cost Intelligence · Estimates use the configured
          pricing catalog.
        </footer>
      </main>
    </div>
  );
}

 
function App() {
  const reportId = new URLSearchParams(window.location.search).get("report");

  if (reportId) {
    return <SharedReport shareId={reportId} />;
  }

  return <Dashboard />;
}

export default App;