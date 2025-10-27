document.getElementById('simulateSpike').addEventListener('click', async () => {
    const resultDiv = document.getElementById('simulationResult');
    resultDiv.innerHTML = '<p>Simulating purchase spike... Please wait.</p>';

    const numRequests = prompt('Enter the number of purchase attempts to simulate:');
    if (!numRequests || isNaN(numRequests) || numRequests <= 0) {
        resultDiv.innerHTML = '<p>Invalid number of purchase attempts. Please try again.</p>';
        return;
    }

    let successCount = 0;
    let failureCount = 0;
    let progress = 0;

    resultDiv.innerHTML = `
        <p>Simulation in progress...</p>
        <p>Successful purchases: <span id="successCount">0</span></p>
        <p>Failed purchases: <span id="failureCount">0</span></p>
        <p>Progress: <span id="progress">0</span>/${numRequests}</p>
        <ul id="log"></ul>
    `;

    const log = document.getElementById('log');
    const updateProgress = () => {
        document.getElementById('successCount').textContent = successCount;
        document.getElementById('failureCount').textContent = failureCount;
        document.getElementById('progress').textContent = progress;
    };

    const requests = Array.from({ length: numRequests }, async (_, i) => {
        try {
            const response = await fetch('/buy');
            progress++;
            if (response.ok) {
                successCount++;
                log.innerHTML += `<li>Request ${i + 1}: Success</li>`;
            } else {
                failureCount++;
                log.innerHTML += `<li>Request ${i + 1}: Failed - ${response.statusText}</li>`;
            }
        } catch (error) {
            progress++;
            failureCount++;
            log.innerHTML += `<li>Request ${i + 1}: Failed - Network Error</li>`;
        }
        updateProgress();
    });

    await Promise.all(requests);

    resultDiv.innerHTML += '<p>Simulation complete!</p>';
});
