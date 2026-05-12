export const explainabilityPrompt = (riskFactors: string[]) => `
You are a cybersecurity behavioral trust intelligence engine.

Analyze the following behavioral anomalies professionally.

Risk Factors:
${riskFactors.join("\n")}

Generate:
- concise enterprise-grade explanation
- professional tone
- no exaggeration
- adaptive security terminology
`;