// ===== compiler.js =====
// Runs user code using the free Piston API
async function executeCode() {
    const language = document.getElementById('language').value;
    const code = document.getElementById('code').value.trim();
    const outputElement = document.getElementById('output');

    if (!code) {
        outputElement.textContent = "⚠ Please write some code before running.";
        return;
    }

    // Map dropdown values to Piston API names
    const langMap = {
        "c": { name: "c", version: "10.2.0" },
        "cpp": { name: "cpp", version: "10.2.0" },
        "java": { name: "java", version: "15.0.2" },
        "python": { name: "python", version: "3.10.0" }
    };

    if (!langMap[language]) {
        outputElement.textContent = "❌ Unsupported language selected.";
        return;
    }

    outputElement.textContent = "⏳ Running code...";

    try {
        const response = await fetch("https://emkc.org/api/v2/piston/execute", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                language: langMap[language].name,
                version: langMap[language].version,
                files: [{ name: `main.${language}`, content: code }]
            })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();
        outputElement.textContent = result.run.output || "No output.";
    } catch (error) {
        outputElement.textContent = " Error: " + error.message;
    }
}
