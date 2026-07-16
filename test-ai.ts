import { aiService } from "./lib/ai/service";

async function test() {
  console.log("Starting chatStream test...");
  
  try {
    const stream = await aiService.chatStream(
      "Hello Mentor, how are you?", 
      { activeFeature: "test" },
      [],
      (chunk) => {
        process.stdout.write(chunk);
      }
    );
    console.log("\n\nDone!");
  } catch (err) {
    console.error("Error:", err);
  }
}

test();
