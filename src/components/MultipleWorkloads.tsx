
import { useState } from "react";

export interface WorkloadLine {
  id: number;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: string;
  quality: string;
  prefixShare: number;
  canWait: number;
}

const providers = [
  { name: "OpenAI", models: ["GPT-4.1", "GPT-4.1 mini", "GPT-4.1 nano"] },
  { name: "Anthropic", models: ["Claude Sonnet", "Claude Haiku", "Claude Opus"] },
  { name: "Google Gemini", models: ["Gemini Pro", "Gemini Flash", "Gemini Flash Lite"] },
  { name: "Mistral", models: ["Mistral Large", "Mistral Small", "Ministral"] },
  { name: "DeepSeek", models: ["DeepSeek V3", "DeepSeek Chat", "DeepSeek Reasoner"] },
  { name: "Groq", models: ["Llama 3.3 70B", "Llama 3.1 8B", "Gemma 2 9B"] },
];

function createWorkload(id: number): WorkloadLine {
  return {
    id,
    provider: "OpenAI",
    model: "GPT-4.1",
    requests: 10000,
    inputTokens: 1000,
    outputTokens: 500,
    taskType: "Chat",
    quality: "Good enough is fine",
    prefixShare: 0,
    canWait: 0,
  };
}

interface Props {
  onSave: (workloads: WorkloadLine[]) => void;
}

export default function MultipleWorkloads({ onSave }: Props) {
  const [workloads, setWorkloads] = useState<WorkloadLine[]>(() => {
    const saved = localStorage.getItem("multipleWorkloads");

    if (saved) {
      try {
        const parsed = JSON.parse(saved) as WorkloadLine[];
        return parsed.map((item) => ({
          ...createWorkload(item.id),
          ...item,
          prefixShare: item.prefixShare ?? 0,
          canWait: item.canWait ?? 0,
        }));
      } catch {
        return [createWorkload(1)];
      }
    }

    return [createWorkload(1)];
  });

  const updateWorkload = (
    id: number,
    field: keyof WorkloadLine,
    value: string | number
  ) => {
    setWorkloads((previous) =>
      previous.map((item) => {
        if (item.id !== id) return item;

        const updated = { ...item, [field]: value };

        if (field === "provider") {
          const selected = providers.find(
            (provider) => provider.name === value
          );
          updated.model = selected?.models[0] || "";
        }

        return updated;
      })
    );
  };

  const addWorkload = () => {
    setWorkloads((previous) => [
      ...previous,
      createWorkload(Date.now()),
    ]);
  };

  const removeWorkload = (id: number) => {
    setWorkloads((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="workload-container">
      <h2>Multiple AI Workloads</h2>
      <p>Add different AI providers and models to compare your usage.</p>

      {workloads.map((item, index) => {
        const selected = providers.find(
          (provider) => provider.name === item.provider
        );

        return (
          <div className="cost-result" key={item.id}>
            <h3>Workload {index + 1}</h3>

            <label>AI Provider</label>
            <select
              value={item.provider}
              onChange={(e) =>
                updateWorkload(item.id, "provider", e.target.value)
              }
            >
              {providers.map((provider) => (
                <option key={provider.name} value={provider.name}>
                  {provider.name}
                </option>
              ))}
            </select>

            <label>Model</label>
            <select
              value={item.model}
              onChange={(e) =>
                updateWorkload(item.id, "model", e.target.value)
              }
            >
              {selected?.models.map((model) => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>

            <label>Monthly API Requests</label>
            <input
              type="number"
              min="1"
              value={item.requests}
              onChange={(e) =>
                updateWorkload(item.id, "requests", Number(e.target.value))
              }
            />

            <label>Average Input Tokens</label>
            <input
              type="number"
              min="0"
              value={item.inputTokens}
              onChange={(e) =>
                updateWorkload(item.id, "inputTokens", Number(e.target.value))
              }
            />

            <label>Average Output Tokens</label>
            <input
              type="number"
              min="0"
              value={item.outputTokens}
              onChange={(e) =>
                updateWorkload(item.id, "outputTokens", Number(e.target.value))
              }
            />

            <label>Task Type</label>
            <select
              value={item.taskType}
              onChange={(e) =>
                updateWorkload(item.id, "taskType", e.target.value)
              }
            >
              <option>Chat</option>
              <option>Classification / Extraction</option>
              <option>Summarization</option>
              <option>Code Generation</option>
              <option>RAG / Q&A</option>
              <option>Agentic</option>
            </select>

            <label>Quality Requirement</label>
            <select
              value={item.quality}
              onChange={(e) =>
                updateWorkload(item.id, "quality", e.target.value)
              }
            >
              <option>Must stay frontier</option>
              <option>Good enough is fine</option>
              <option>Cheapest that works</option>
            </select>

            <label>Repeated Prefix Share (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={item.prefixShare}
              onChange={(e) =>
                updateWorkload(item.id, "prefixShare", Math.min(100, Math.max(0, Number(e.target.value))))
              }
            />

            <label>Requests that can wait up to 24 hours (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={item.canWait}
              onChange={(e) =>
                updateWorkload(item.id, "canWait", Math.min(100, Math.max(0, Number(e.target.value))))
              }
            />

            {workloads.length > 1 && (
              <button type="button" onClick={() => removeWorkload(item.id)}>
                Remove Workload
              </button>
            )}
          </div>
        );
      })}

      <button type="button" onClick={addWorkload}>
        + Add Another Workload
      </button>

      <button
        type="button"
        onClick={() => {
          localStorage.setItem("multipleWorkloads", JSON.stringify(workloads));
          onSave(workloads);
        }}
      >
        Save All Workloads
      </button>
    </div>
  );
}
