
import { useEffect, useState } from "react";
import {
  calculateMonthlyCost,
  type Workload,
} from "../utils/costCalculator";
import { getModelPricing } from "../utils/pricing";
import { optimizeWorkload } from "../utils/optimizer";
import SavingsChart from "./SavingsChart";
import PlainEnglishInput from "./PlainEnglishInput";
import MultipleWorkloads from "./MultipleWorkloads";
import { calculateMultipleWorkloads } from "../utils/multipleCostCalculator";
import { getTop3Models } from "../utils/modelRecommendations";
const providerModels = [
  {
    provider: "OpenAI",
    models: ["GPT-4.1", "GPT-4.1 mini", "GPT-4.1 nano"],
  },
  {
    provider: "Anthropic",
    models: ["Claude Sonnet", "Claude Haiku", "Claude Opus"],
  },
  {
    provider: "Google Gemini",
    models: ["Gemini Pro", "Gemini Flash", "Gemini Flash Lite"],
  },
  {
    provider: "Mistral",
    models: ["Mistral Large", "Mistral Small", "Ministral"],
  },
  {
    provider: "DeepSeek",
    models: ["DeepSeek V3", "DeepSeek Chat", "DeepSeek Reasoner"],
  },
  {
    provider: "Groq",
    models: ["Llama 3.3 70B", "Llama 3.1 8B", "Gemma 2 9B"],
  },
];

function WorkloadForm() {
  const [provider, setProvider] = useState("OpenAI");
  const [model, setModel] = useState("GPT-4.1");
  const [requests, setRequests] = useState("100000");
  const [inputTokens, setInputTokens] = useState("1000");
  const [outputTokens, setOutputTokens] = useState("500");
  const [taskType, setTaskType] = useState("General");
  const [quality, setQuality] = useState("Medium");
  const [prefixShare, setPrefixShare] = useState("0");
  const [canWait, setCanWait] = useState("No");
  const [committedCapacity, setCommittedCapacity] = useState("No");

  const [result, setResult] = useState<
    ReturnType<typeof calculateMonthlyCost> | null
  >(null);
const [optimization, setOptimization] = useState<
  ReturnType<typeof optimizeWorkload> | null
>(null);
const [topModels, setTopModels] = useState<
  ReturnType<typeof getTop3Models>
>([]);
const [multipleResult, setMultipleResult] =
  useState<ReturnType<typeof calculateMultipleWorkloads> | null>(null);

useEffect(() => {
  const savedData = localStorage.getItem("workloadData");
  if (savedData) {
    try {
      const data: Workload = JSON.parse(savedData);

      setProvider(data.provider);
      setModel(data.model);
      setRequests(String(data.requests));
      setInputTokens(String(data.inputTokens));
      setOutputTokens(String(data.outputTokens));
      setTaskType(data.taskType);
      setQuality(data.quality);
      setPrefixShare(String(data.prefixShare));
      setCanWait(data.canWait);
      setCommittedCapacity(data.committedCapacity);
    } catch {
      localStorage.removeItem("workloadData");
    }
  }
}, []);

  const selectedProvider = providerModels.find(
    (item) => item.provider === provider
  );

  const handleProviderChange = (value: string) => {
    const newProvider = providerModels.find(
      (item) => item.provider === value
    );

    setProvider(value);
    setModel(newProvider?.models[0] || "");
    setResult(null);
    setOptimization(null);
  };

  const applyPlainEnglishData = (data: Workload) => {
    setProvider(data.provider);
    setModel(data.model);
    setRequests(String(data.requests));
    setInputTokens(String(data.inputTokens));
    setOutputTokens(String(data.outputTokens));
    setTaskType(data.taskType);
    setQuality(data.quality);
    setPrefixShare(String(data.prefixShare));
    setCanWait(data.canWait);
    setCommittedCapacity(data.committedCapacity);

    setResult(null);
    setOptimization(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const workload: Workload = {
      provider,
      model,
      requests: Number(requests),
      inputTokens: Number(inputTokens),
      outputTokens: Number(outputTokens),
      taskType,
      quality,
      prefixShare: Number(prefixShare),
      canWait,
      committedCapacity,
    };

    const pricing = getModelPricing(provider, model);

    if (!pricing) {
      alert("Pricing not available for this model.");
      return;
    }

    const calculation = calculateMonthlyCost(workload, pricing);
    const optimized = optimizeWorkload(workload);
    const recommendations = getTop3Models(workload);
setTopModels(recommendations);

    localStorage.setItem("workloadData", JSON.stringify(workload));

    setResult(calculation);
    setOptimization(optimized);
  };

  return (
    <div className="workload-container">
      <h2>LLM Workload Details</h2>
      <p>Enter your monthly AI API usage details.</p>

     <PlainEnglishInput onApply={applyPlainEnglishData} />

<hr />

<MultipleWorkloads
  onSave={(workloads) => {
    const calculation = calculateMultipleWorkloads(workloads);

    setMultipleResult(calculation);

    localStorage.setItem(
      "multipleWorkloads",
      JSON.stringify(workloads)
    );
  }}
/>
{multipleResult && (
  <div className="cost-result">
    <h2>Multiple Workloads Results</h2>

    <h3>
      Total Current Cost: $
      {multipleResult.totalCurrentCost.toFixed(2)}
    </h3>

    <h3>
      Total Optimized Cost: $
      {multipleResult.totalOptimizedCost.toFixed(2)}
    </h3>

    <h3>
      Monthly Savings: $
      {multipleResult.totalMonthlySavings.toFixed(2)}
    </h3>

    <h3>
      Yearly Savings: $
      {multipleResult.totalYearlySavings.toFixed(2)}
    </h3>

    {multipleResult.results.map((item) => (
      <div key={item.id}>
        <p>Provider: {item.provider}</p>
        <p>Current Model: {item.model}</p>
        <p>Recommended Model: {item.recommendedModel}</p>
        <p>Current Cost: ${item.currentCost.toFixed(2)}</p>
        <p>Optimized Cost: ${item.optimizedCost.toFixed(2)}</p>
        <p>Monthly Savings: ${item.monthlySavings.toFixed(2)}</p>
        <hr />

<h4>Top 3 Model Recommendations</h4>

{item.topModels.map((model, index) => (
  <div key={model.model}>
    <p>{index + 1}. {model.model}</p>
    <p>Monthly Cost: ${model.monthlyCost.toFixed(2)}</p>
    <p>{model.qualityNote}</p>
  </div>
))}

<h4>Savings Breakdown</h4>

{item.savingsBreakdown.map((saving) => (
  <p key={saving.name}>
    {saving.name}:{" "}
    {saving.amount !== null
      ? `$${saving.amount.toFixed(2)}`
      : saving.status}
  </p>
))}

<hr />

      </div>
    ))}
  </div>
)}

<hr />

<h3>Or Enter Details Manually</h3>
      
      <form onSubmit={handleSubmit}>
        <label>AI Provider</label>
        <select
          value={provider}
          onChange={(e) => handleProviderChange(e.target.value)}
        >
          {providerModels.map((item) => (
            <option key={item.provider} value={item.provider}>
              {item.provider}
            </option>
          ))}
        </select>

        <label>Model</label>
        <select
          value={model}
          onChange={(e) => {
            setModel(e.target.value);
            setResult(null);
            setOptimization(null);
          }}
        >
          {selectedProvider?.models.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label>Monthly API Requests</label>
        <input
          type="number"
          min="1"
          value={requests}
          onChange={(e) => setRequests(e.target.value)}
          required
        />

        <label>Average Input Tokens per Request</label>
        <input
          type="number"
          min="0"
          value={inputTokens}
          onChange={(e) => setInputTokens(e.target.value)}
          required
        />

        <label>Average Output Tokens per Request</label>
        <input
          type="number"
          min="0"
          value={outputTokens}
          onChange={(e) => setOutputTokens(e.target.value)}
          required
        />

        <label>Task Type</label>
        <select
          value={taskType}
          onChange={(e) => setTaskType(e.target.value)}
        >
          <option value="General">General</option>
          <option value="Customer Support">Customer Support</option>
          <option value="Coding">Coding</option>
          <option value="Content Writing">Content Writing</option>
          <option value="Data Analysis">Data Analysis</option>
          <option value="Summarization">Summarization</option>
        </select>

        <label>Required Quality</label>
        <select
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label>Repeated Prefix Share (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          value={prefixShare}
          onChange={(e) => setPrefixShare(e.target.value)}
          required
        />

        <label>Can requests wait up to 24 hours?</label>
        <select
          value={canWait}
          onChange={(e) => setCanWait(e.target.value)}
        >
          <option value="No">No</option>
          <option value="Yes">Yes</option>
        </select>

        <label>Eligible for Committed Capacity Discount?</label>
        <select
          value={committedCapacity}
          onChange={(e) => setCommittedCapacity(e.target.value)}
        >
          <option value="No">No</option>
          <option value="Yes">Yes</option>
        </select>

        <button type="submit">Calculate My Cost</button>
      </form>

      {result && (
        <>
          <div className="cost-result">
            <h2>Your Current AI Cost</h2>
            <h3>${result.monthlyCost.toFixed(2)} / month</h3>
            <p>Yearly Cost: ${result.yearlyCost.toFixed(2)}</p>
            <p>Input Token Cost: ${result.inputCost.toFixed(2)}</p>
            <p>Output Token Cost: ${result.outputCost.toFixed(2)}</p>
          </div>

          {optimization && (
            <div className="cost-result">
              <h2>AI Cost Optimization Results</h2>

              <p>Current Model: {optimization.currentModel}</p>
              <p>Recommended Model: {optimization.recommendedModel}</p>

              <p>
                Current Monthly Cost: $
                {optimization.currentCost.toFixed(2)}
              </p>

              <p>
                Optimized Monthly Cost: $
                {optimization.optimizedCost.toFixed(2)}
              </p>

              <h3>
                Monthly Savings: $
                {optimization.monthlySavings.toFixed(2)}
              </h3>

              <h3>
                Yearly Savings: $
                {optimization.yearlySavings.toFixed(2)}
              </h3>

              <p>
                Savings Percentage:{" "}
                {optimization.savingsPercentage.toFixed(2)}%
              </p>

              <p>{optimization.recommendation}</p>

              <hr />

              <h2>Savings Breakdown</h2>
              <p>See how your estimated savings are calculated.</p>

              {optimization.savingsBreakdown.map((item) => (
                <div key={item.name}>
                  <p>
                    <strong>{item.name}:</strong>{" "}
                    {item.amount !== null
                      ? `$${item.amount.toFixed(2)} / month`
                      : item.status}
                  </p>
                </div>
              ))}
              <hr />

<h2>Top 3 Model Recommendations</h2>

{topModels.map((item, index) => (
  <div key={item.model}>
    <h3>{index + 1}. {item.model}</h3>
    <p>
      Estimated Monthly Cost: ${item.monthlyCost.toFixed(2)}
    </p>
    <p>{item.qualityNote}</p>
    {item.isCurrent && <p>Current Model</p>}
    <hr />
  </div>
))}
            </div>
          )}

          {optimization && (
            <SavingsChart
              currentCost={optimization.currentCost}
              optimizedCost={optimization.optimizedCost}
            />
          )}
        </>
      )}
    </div>
  );
}

export default WorkloadForm;
