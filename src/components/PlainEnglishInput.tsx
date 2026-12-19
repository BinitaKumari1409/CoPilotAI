
import { useState } from "react";

interface PlainEnglishInputProps {
  onApply: (data: {
    provider: string;
    model: string;
    requests: number;
    inputTokens: number;
    outputTokens: number;
    taskType: string;
    quality: string;
    prefixShare: number;
    canWait: string;
    committedCapacity: string;
  }) => void;
}

export default function PlainEnglishInput({
  onApply,
}: PlainEnglishInputProps) {
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function handleConvert() {
    const text = description.toLowerCase();

    const requestsMatch = text.match(/([\d,]+)\s*requests?/);
    const inputMatch = text.match(/([\d,]+)\s*input\s*tokens?/);
    const outputMatch = text.match(/([\d,]+)\s*output\s*tokens?/);

    const requests = requestsMatch
      ? Number(requestsMatch[1].replace(/,/g, ""))
      : 10000;

    const inputTokens = inputMatch
      ? Number(inputMatch[1].replace(/,/g, ""))
      : 1000;

    const outputTokens = outputMatch
      ? Number(outputMatch[1].replace(/,/g, ""))
      : 500;

    let provider = "OpenAI";
    let model = "GPT-4.1";

    if (text.includes("anthropic") || text.includes("claude")) {
      provider = "Anthropic";
      model = "Claude Sonnet";
    } else if (text.includes("gemini") || text.includes("google")) {
      provider = "Google Gemini";
      model = "Gemini Pro";
    } else if (text.includes("mistral")) {
      provider = "Mistral";
      model = "Mistral Large";
    } else if (text.includes("deepseek")) {
      provider = "DeepSeek";
      model = "DeepSeek V3";
    } else if (text.includes("groq") || text.includes("llama")) {
      provider = "Groq";
      model = "Llama 3.3 70B";
    }

    if (!description.trim()) {
      setMessage("Please enter your AI workload description.");
      return;
    }

    onApply({
      provider,
      model,
      requests,
      inputTokens,
      outputTokens,
      taskType: "General",
      quality: "Medium",
      prefixShare: 0,
      canWait: "No",
      committedCapacity: "No",
    });

    setMessage("Workload details filled! Please review them below.");
  }

  return (
    <div className="workload-container">
      <h2>Describe Your AI Workload</h2>
      <p>
        Explain your AI usage in simple English. We will extract the
        workload details for you.
      </p>

      <textarea
        rows={5}
        placeholder="Example: I use GPT-4.1 for 10000 requests per month, with 1000 input tokens and 500 output tokens."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "12px" }}
      />

      <button className="primary-btn" onClick={handleConvert}>
        Convert to Workload
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}
