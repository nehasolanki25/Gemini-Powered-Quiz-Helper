const btn = document.getElementById("btn");
const topic = document.getElementById("topic");
const result = document.getElementById("result");

const API_KEY = "";

const generateQuiz = async () => {
    const userTopic = topic.value.trim();

    if (!userTopic) {
        result.innerText = "⚠️ Please enter a topic.";
        return;
    }

    result.innerText = "Loading...";

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                           text: `Give me 2 short quiz questions with answers about ${userTopic}. Do not use **, Use only Question: and Answer:. Use plain text only.`
                        }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            result.innerText =
                "⚠️ API limit exceeded. Please try again later.";
            return;
        }

        result.innerText =
            data.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No quiz generated.";

    } catch (error) {
        console.error(error);
        result.innerText = "⚠️ Failed to fetch quiz.";
    }
};

btn.addEventListener("click", generateQuiz);