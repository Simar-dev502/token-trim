
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, Plus, Trash2, Sparkles, Zap,
  TrendingDown, Bot, BarChart3, ShieldCheck,
  ChevronDown, ArrowUpRight, Gauge
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";

import { models, providers, getModel } from "./data/models";
import { calculatePortfolio } from "./lib/costEngine";
import type { Workload, TaskType, QualityRequirement } from "./types";
import "./App.css";

const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  name: "New workload",
  provider: "OpenAI",
  modelId: "gpt-4.1",
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  task: "chat",
  quality: "good-enough",
  repeatedPrefix: 40,
  batchShare: 20,
});

const initialWorkloads: Workload[] = [
  {
    ...createWorkload(),
    id: "workload-1",
    name: "Customer support chatbot",
  },
  {
    ...createWorkload(),
    id: "workload-2",
    name: "Ticket classification",
    modelId: "claude-sonnet-4",
    provider: "Anthropic",
    requests: 200000,
    inputTokens: 800,
    outputTokens: 150,
    task: "classification",
    quality: "cheapest",
    repeatedPrefix: 30,
    batchShare: 80,
  },
];

const formatMoney = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);

function App() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try {
      const saved = localStorage.getItem("tokentrim-workloads");
      return saved ? JSON.parse(saved) : initialWorkloads;
    } catch {
      return initialWorkloads;
    }
  });

  const [activeTab, setActiveTab] = useState("calculator");
  const [description, setDescription] = useState("");
  const [showAIMessage, setShowAIMessage] = useState(false);
  const [email, setEmail] = useState("");
  const [reportSaved, setReportSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "tokentrim-workloads",
      JSON.stringify(workloads)
    );
  }, [workloads]);

  const portfolio = useMemo(
    () => calculatePortfolio(workloads),
    [workloads]
  );

  const updateWorkload = (
    id: string,
    field: keyof Workload,
    value: string | number
  ) => {
    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const addWorkload = () => {
    setWorkloads((previous) => [
      ...previous,
      {
        ...createWorkload(),
        name: `Workload ${previous.length + 1}`,
      },
    ]);
  };

  const removeWorkload = (id: string) => {
    setWorkloads((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleProviderChange = (
    id: string,
    provider: Workload["provider"]
  ) => {
    const firstModel = models.find(
      (model) => model.provider === provider
    );

    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              provider,
              modelId: firstModel?.id ?? item.modelId,
            }
          : item
      )
    );
  };

  const handleAIIntake = () => {
    if (!description.trim()) return;
    setShowAIMessage(true);
  };

  const saveReport = () => {
    if (!email.includes("@")) return;

    const savedReports = JSON.parse(
      localStorage.getItem("tokentrim-leads") || "[]"
    );

    savedReports.push({
      email,
      monthlySavings: portfolio.monthlySavings,
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem(
      "tokentrim-leads",
      JSON.stringify(savedReports)
    );

    setReportSaved(true);
  };

  const chartData = [
    { name: "Downgrade", savings: portfolio.downgradeSaving },
    { name: "Routing", savings: portfolio.routingSaving },
    { name: "Caching", savings: portfolio.cachingSaving },
    { name: "Batch", savings: portfolio.batchSaving },
    { name: "Meterline", savings: portfolio.meterlineSaving },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Zap size={19} fill="currentColor" /></span>
          Token<span>Trim</span>
          <span className="beta">BETA</span>
        </a>

        <nav className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#calculator">Calculator</a>
          <a href="#results">Results</a>
        </nav>

        <button
          className="header-button"
          onClick={() =>
            document.getElementById("calculator")?.scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          Start optimizing <ArrowUpRight size={16} />
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={14} />
              INTELLIGENT AI COST OPTIMIZATION
            </div>

            <h1>
              Stop overpaying for
              <br />
              <span>Artificial Intelligence.</span>
            </h1>

            <p className="hero-description">
              Find cheaper models, optimize your prompts and reduce
              your LLM API bill. All in one free calculator.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() =>
                  document.getElementById("calculator")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Calculate my savings <ArrowRight size={17} />
              </button>
              <span className="free-label">
                <ShieldCheck size={15} /> No login required
              </span>
            </div>

            <div className="hero-stats">
              <div><strong>6</strong><span>AI providers</span></div>
              <div><strong>18</strong><span>Model entries</span></div>
              <div><strong>4+</strong><span>Optimization levers</span></div>
            </div>
          </div>
          <div className="hero-card">
            <div className="mini-card-top">
              <span><span className="live-dot" /> LIVE PREVIEW</span>
              <Gauge size={18} />
            </div>
            <p className="muted">Potential monthly savings</p>
            <h2>$2,450<span>.00</span></h2>
            <div className="savings-line">
              <TrendingDown size={15} /> Illustrative example
            </div>
            <div className="mini-bars">
              <div><span>Current spend</span><strong>$3,200</strong></div>
              <div className="bar"><i style={{ width: "100%" }} /></div>
              <div><span>Optimized spend</span><strong>$750</strong></div>
              <div className="bar"><i style={{ width: "23%" }} /></div>
            </div>
            <p className="demo-note">Illustrative preview, not a customer result.</p>
          </div>
        </section>

        <section className="trust-strip">
          <span>COMPARE ACROSS PROVIDERS</span>
          {providers.map((provider) => (
            <span key={provider}>{provider}</span>
          ))}
        </section>

        <section id="how-it-works" className="how-section">
          <div className="section-heading">
            <div className="eyebrow">SIMPLE. TRANSPARENT. FREE.</div>
            <h2>Optimize in three simple steps.</h2>
          </div>
          <div className="steps-grid">
            {[
              ["01", "Describe your workload", "Tell us which models you use and how much traffic you handle."],
              ["02", "Compare optimization options", "Explore cheaper models, caching, batching and routing."],
              ["03", "Discover your savings", "See the potential monthly and annual impact."],
            ].map(([number, title, desc]) => (
              <div className="step-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="calculator" className="calculator-section">
          <div className="section-heading">
            <div className="eyebrow">YOUR AI WORKLOAD</div>
            <h2>Let's understand your API spend.</h2>
            <p>Add your workloads below. You can have multiple models and use cases.</p>
          </div>

          <div className="intake-card">
            <div className="intake-title">
              <div>
                <Sparkles size={19} />
                <strong>Describe your workload in plain English</strong>
              </div>
              <span className="optional-tag">AI INTAKE · OPTIONAL</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setShowAIMessage(false);
              }}
              placeholder="Example: We run a support bot using GPT-4 class models, about 40k chats a month, with a long system prompt..."
              maxLength={3000}
            />
            <div className="intake-bottom">
              <span>{description.length}/3000 characters</span>
              <button
                className="secondary-button"
                onClick={handleAIIntake}
              >
                <Sparkles size={15} /> Extract workload
              </button>
            </div>
            {showAIMessage && (
              <div className="info-message">
                AI intake is not configured yet. Please use the manual
                workload form below. No data has been invented.
              </div>
            )}
          </div>

          <div className="workload-heading">
            <div>
              <h3>Workload configuration</h3>
              <p>Enter the average monthly usage for each workload.</p>
            </div>
            <button className="secondary-button" onClick={addWorkload}>
              <Plus size={16} /> Add workload
            </button>
          </div>

          {workloads.map((workload, index) => {
            const availableModels = models.filter(
              (model) => model.provider === workload.provider
            );

            return (
              <div className="workload-card" key={workload.id}>
                <div className="workload-card-header">
                  <div className="workload-number">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{workload.name}</strong>
                      <small>LLM workload</small>
                    </div>
                  </div>
                  <button
                    className="delete-button"
                    aria-label="Remove workload"
                    onClick={() => removeWorkload(workload.id)}
                    disabled={workloads.length === 1}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="form-grid">
                  <label>
                    Workload name
                    <input
                      value={workload.name}
                      onChange={(e) =>
                        updateWorkload(workload.id, "name", e.target.value)
                      }
                    />
                  </label>

                  <label>
                    Provider
                    <select
                      value={workload.provider}
                      onChange={(e) =>
                        handleProviderChange(
                          workload.id,
                          e.target.value as Workload["provider"]
                        )
                      }
                    >
                      {providers.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Current model
                    <select
                      value={workload.modelId}
                      onChange={(e) => {
                        const selected = getModel(e.target.value);
                        setWorkloads((old) =>
                          old.map((w) =>
                            w.id === workload.id
                              ? { ...w, modelId: selected.id }
                              : w
                          )
                        );
                      }}
                    >
                      {availableModels.map((m) => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Monthly requests
                    <input
                      type="number"
                      min="0"
                      value={workload.requests}
                      onChange={(e) =>
                        updateWorkload(workload.id, "requests", Math.max(0, Number(e.target.value)))
                      }
                    />
                  </label>

                  <label>
                    Input tokens / request
                    <input
                      type="number"
                      min="0"
                      value={workload.inputTokens}
                      onChange={(e) =>
                        updateWorkload(workload.id, "inputTokens", Math.max(0, Number(e.target.value)))
                      }
                    />
                  </label>

                  <label>
                    Output tokens / request
                    <input
                      type="number"
                      min="0"
                      value={workload.outputTokens}
                      onChange={(e) =>
                        updateWorkload(workload.id, "outputTokens", Math.max(0, Number(e.target.value)))
                      }
                    />
                  </label>

                  <label>
                    Task type
                    <select
                      value={workload.task}
                      onChange={(e) =>
                        updateWorkload(workload.id, "task", e.target.value as TaskType)
                      }
                    >
                      <option value="chat">Chat</option>
                      <option value="classification">Classification / extraction</option>
                      <option value="summarization">Summarisation</option>
                      <option value="code">Code generation</option>
                      <option value="rag">RAG / Q&A</option>
                      <option value="agentic">Agentic / multi-step</option>
                    </select>
                  </label>

                  <label>
                    Quality requirement
                    <select
                      value={workload.quality}
                      onChange={(e) =>
                        updateWorkload(workload.id, "quality", e.target.value as QualityRequirement)
                      }
                    >
                      <option value="frontier">Must stay frontier</option>
                      <option value="good-enough">Good enough is fine</option>
                      <option value="cheapest">Cheapest that works</option>
                    </select>
                  </label>

                  <label>
                    Repeated input prefix: {workload.repeatedPrefix}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={workload.repeatedPrefix}
                      onChange={(e) =>
                        updateWorkload(workload.id, "repeatedPrefix", Number(e.target.value))
                      }
                    />
                  </label>

                  <label>
                    Batch eligible requests: {workload.batchShare}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={workload.batchShare}
                      onChange={(e) =>
                        updateWorkload(workload.id, "batchShare", Number(e.target.value))
                      }
                    />
                  </label>
                </div>
              </div>
            );
          })}

          <button
            className="primary-button calculate-button"
            onClick={() =>
              document.getElementById("results")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Calculate my optimization <ArrowRight size={18} />
          </button>
        </section>

        <section id="results" className="results-section">
          <div className="section-heading">
            <div className="eyebrow">YOUR OPTIMIZATION REPORT</div>
            <h2>Your AI bill, reimagined.</h2>
            <p>Estimates based on the currently selected development pricing dataset.</p>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <span>Current monthly spend</span>
              <h2>{formatMoney(portfolio.currentSpend)}</h2>
              <small>Before optimization</small>
            </div>
            <div className="metric-card highlight">
              <span>Optimized monthly spend</span>
              <h2>{formatMoney(portfolio.optimizedSpend)}</h2>
              <small>Including assumed Meterline discount</small>
            </div>
            <div className="metric-card savings">
              <span>Potential monthly savings</span>
              <h2>{formatMoney(portfolio.monthlySavings)}</h2>
              <small><TrendingDown size={14} /> {formatMoney(portfolio.annualSavings)} annually</small>
            </div>
          </div>

          {portfolio.monthlySavings < 50 && (
            <div className="info-message">
              Your estimated savings are below $50/month. Your current
              setup may already be efficient. Consider price-change alerts.
            </div>
          )}

          <div className="dashboard-grid">
            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Savings breakdown</h3>
                  <p>Contribution of each optimization lever</p>
                </div>
                <BarChart3 size={20} />
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#252a38" />
                    <XAxis dataKey="name" stroke="#9399ac" fontSize={11} />
                    <YAxis stroke="#9399ac" fontSize={11} />
                    <Tooltip
                      formatter={(value) => formatMoney(Number(value))}
                      contentStyle={{
                        background: "#151a27",
                        border: "1px solid #30364a",
                        borderRadius: 10,
                      }}
                    />
                    <Bar dataKey="savings" fill="#8975f5" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel">
              <h3>Optimization summary</h3>
              <p className="panel-subtitle">Monthly estimated contribution</p>
              {chartData.map((item) => (
                <div className="lever-row" key={item.name}>
                  <span>{item.name}</span>
                  <strong>{formatMoney(item.savings)}</strong>
                </div>
              ))}
              <div className="panel-total">
                <span>Total estimated savings</span>
                <strong>{formatMoney(portfolio.currentSpend - portfolio.optimizedSpend)}</strong>
              </div>
            </div>
          </div>

          <div className="panel line-results">
            <h3>Workload recommendations</h3>
            {portfolio.results.map((result) => {
              const workload = workloads.find(
                (w) => w.id === result.workloadId
              )!;

              return (
                <div className="recommendation" key={result.workloadId}>
                  <div>
                    <span className="recommendation-label">WORKLOAD</span>
                    <h4>{workload.name}</h4>
                    <p>{getModel(workload.modelId).name} → {result.recommendation.name}</p>
                    <small>
                      Recommended as the lowest-cost model in the
                      assumed task-quality tier. Benchmark validation required.
                    </small>
                  </div>
                  <div className="recommendation-price">
                    <span>{formatMoney(result.currentCost)}</span>
                    <strong>{formatMoney(result.optimizedCost)}</strong>
                    <small>Optimized monthly cost</small>
                  </div>
                </div>
              );
            })}
          </div>

          {portfolio.results.map((result) => (
            <div className="panel comparison-panel" key={`compare-${result.workloadId}`}>
              <h3>Top model options: {workloads.find(w => w.id === result.workloadId)?.name}</h3>
              <p className="panel-subtitle">
                Illustrative tier classifications, not benchmark-verified quality guarantees.
              </p>
              <div className="comparison-table">
                <div className="comparison-row comparison-head">
                  <span>Model</span><span>Input / 1M</span><span>Output / 1M</span><span>Tier</span>
                </div>
                {result.alternatives.map((model) => (
                  <div className="comparison-row" key={model.id}>
                    <span>{model.name}</span>
                    <span>${model.inputPrice}</span>
                    <span>${model.outputPrice}</span>
                    <span>{model.tier === 3 ? "Frontier" : model.tier === 2 ? "Mid-tier" : "Small"}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {portfolio.monthlySavings > 1000 && (
            <div className="meterline-cta">
              <Sparkles size={22} />
              <div>
                <h3>Unlock additional savings with Meterline</h3>
                <p>Your estimated savings exceed $1,000/month. Explore committed API capacity with an assumed additional 20% discount.</p>
              </div>
            </div>
          )}

          <div className="panel email-panel">
            <div>
              <h3>Save your optimization report</h3>
              <p>Enter your email to prepare your report-saving request.</p>
            </div>
            <div className="email-input-row">
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setReportSaved(false);
                }}
              />
              <button className="primary-button" onClick={saveReport}>
                Save report <ArrowRight size={15} />
              </button>
            </div>
            {reportSaved && (
              <div className="info-message">
                Saved locally in this browser prototype. Backend email delivery will be added in the next phase.
              </div>
            )}
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <span className="brand-icon"><Zap size={17} /></span>
          Token<span>Trim</span>
        </a>
        <p>Spend smarter. Build better. © 2026 TokenTrim.</p>
        <span>Independent cost estimates · Not affiliated with Meterline</span>
      </footer>
    </div>
  );
}

export default App;
