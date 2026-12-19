
import { useEffect, useState } from "react";

type ReportWorkload = {
  label: string;
  currentModel: string;
  recommendedModel: string;
  currentCost: number;
  optimizedCost: number;
  savings: number;
};

type SharedReportData = {
  shareId: string;
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  workloads: ReportWorkload[];
  createdAt: string;
};

type Props = {
  shareId: string;
};

function SharedReport({ shareId }: Props) {
  const [report, setReport] = useState<SharedReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/reports/${encodeURIComponent(shareId)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Report not found.");
        }

        setReport(data.report);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load this report."
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchReport();
  }, [shareId]);

  const formatCurrency = (amount: number) =>
    `$${amount.toFixed(2)}`;

  if (loading) {
    return (
      <div className="app" style={styles.center}>
        <h2>Loading your cost report...</h2>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="app" style={styles.center}>
        <div style={styles.errorCard}>
          <h1>Report unavailable</h1>
          <p>{error || "The requested report could not be found."}</p>
          <a href="/" style={styles.link}>
            Back to TokenTrim
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="app" style={styles.page}>
      <main style={styles.container}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>TokenTrim</h1>
            <p style={styles.muted}>Shared LLM Cost Optimization Report</p>
          </div>

          <a href="/" style={styles.link}>
            Open Dashboard
          </a>
        </header>

        <section style={styles.intro}>
          <p style={styles.eyebrow}>COST OPTIMIZATION REPORT</p>
          <h2>Your AI spending overview</h2>
          <p style={styles.muted}>
            A saved snapshot of estimated LLM costs and potential savings.
          </p>
          <small style={styles.muted}>
            Report ID: {report.shareId}
          </small>
          <br />
          <small style={styles.muted}>
            Created: {new Date(report.createdAt).toLocaleString()}
          </small>
        </section>

        <section style={styles.stats}>
          <div style={styles.card}>
            <p style={styles.muted}>Current monthly cost</p>
            <h2>{formatCurrency(report.currentMonthlyCost)}</h2>
          </div>

          <div style={styles.card}>
            <p style={styles.muted}>Optimized monthly cost</p>
            <h2>{formatCurrency(report.optimizedMonthlyCost)}</h2>
          </div>

          <div style={styles.card}>
            <p style={styles.muted}>Monthly savings</p>
            <h2 style={styles.green}>
              {formatCurrency(report.monthlySavings)}
            </h2>
          </div>

          <div style={styles.card}>
            <p style={styles.muted}>Annual savings</p>
            <h2 style={styles.green}>
              {formatCurrency(report.annualSavings)}
            </h2>
          </div>
        </section>

        <section style={styles.card}>
          <h2>Workload breakdown</h2>
          <p style={styles.muted}>
            Estimated monthly costs for each saved workload.
          </p>

          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Workload</th>
                  <th style={styles.th}>Current model</th>
                  <th style={styles.th}>Recommended model</th>
                  <th style={styles.th}>Current cost</th>
                  <th style={styles.th}>Optimized cost</th>
                  <th style={styles.th}>Savings</th>
                </tr>
              </thead>

              <tbody>
                {report.workloads.map((workload, index) => (
                  <tr key={`${workload.label}-${index}`}>
                    <td style={styles.td}>
                      {workload.label}
                    </td>
                    <td style={styles.td}>
                      {workload.currentModel}
                    </td>
                    <td style={styles.td}>
                      {workload.recommendedModel || workload.currentModel}
                    </td>
                    <td style={styles.td}>
                      {formatCurrency(workload.currentCost)}
                    </td>
                    <td style={styles.td}>
                      {formatCurrency(workload.optimizedCost)}
                    </td>
                    <td style={{ ...styles.td, ...styles.green }}>
                      {formatCurrency(workload.savings)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer style={styles.footer}>
          TokenTrim · LLM Cost Intelligence
          <p style={styles.muted}>
            Estimates are based on the pricing catalog and workload
            information available when this report was created.
          </p>
        </footer>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: "30px 16px",
    background: "#f5f6fa",
    color: "#202534",
  },
  center: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  container: {
    maxWidth: "1150px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "32px",
  },
  heading: {
    margin: 0,
    fontSize: "28px",
  },
  intro: {
    marginBottom: "28px",
  },
  eyebrow: {
    color: "#654bd9",
    fontWeight: 700,
    fontSize: "12px",
    letterSpacing: "1px",
  },
  muted: {
    color: "#788195",
    fontSize: "14px",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  card: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "12px",
    border: "1px solid #e6e8ef",
    marginBottom: "20px",
    overflow: "hidden",
  },
  green: {
    color: "#15966a",
    fontWeight: 700,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    minWidth: "750px",
  },
  th: {
    textAlign: "left",
    padding: "13px",
    borderBottom: "1px solid #e6e8ef",
    fontSize: "13px",
  },
  td: {
    padding: "13px",
    borderBottom: "1px solid #e6e8ef",
    fontSize: "13px",
  },
  link: {
    color: "#654bd9",
    fontWeight: 700,
    textDecoration: "none",
  },
  errorCard: {
    background: "#ffffff",
    padding: "32px",
    borderRadius: "12px",
    maxWidth: "500px",
    textAlign: "center",
  },
  footer: {
    textAlign: "center",
    marginTop: "35px",
    padding: "20px",
  },
};

export default SharedReport;
