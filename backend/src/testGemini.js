import ai from "./config/gemini.js";

async function testGemini() {
  try {
    console.log("Connecting to Gemini AI...");

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: "Reply with: CodeLens AI connection successful.",
    });

    console.log(response.text);
  } catch (error) {
    console.error("Gemini connection failed:");
    console.error(error.message);
    process.exitCode = 1;
  }
}

testGemini();