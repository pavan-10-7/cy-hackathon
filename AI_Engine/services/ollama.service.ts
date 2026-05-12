import axios from "axios";

export class OllamaService {
  async generate(prompt: string) {
    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3:8b",
        prompt,
        stream: false,
      }
    );

    return response.data.response;
  }
}