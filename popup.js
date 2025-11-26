document.addEventListener('DOMContentLoaded', () => {
  // Navigation
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Update Nav
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Update Section
      const targetId = item.getAttribute('data-target');
      sections.forEach(section => {
        section.classList.remove('active-section');
        if (section.id === targetId) {
          section.classList.add('active-section');
        }
      });
    });
  });

  // Date Display
  const dateElement = document.getElementById('currentDate');
  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
  dateElement.textContent = new Date().toLocaleDateString('en-IN', options);

  // Rate Logic
  const price24kEl = document.getElementById('price-24k');
  const price22kEl = document.getElementById('price-22k');
  const trend24kEl = document.getElementById('trend-24k');
  const trend22kEl = document.getElementById('trend-22k');
  const refreshBtn = document.getElementById('refresh-btn');

  // Load last saved rate or fetch new
  fetchRates();

  refreshBtn.addEventListener('click', () => {
    refreshBtn.innerHTML = 'Refreshing...';
    setTimeout(() => {
      fetchRates();
      refreshBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M23 4v6h-6"></path>
          <path d="M1 20v-6h6"></path>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
        </svg>
        Refresh Rates
      `;
    }, 800);
  });

  // History Logic
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('clear-history');

  clearHistoryBtn.addEventListener('click', () => {
    chrome.storage.local.set({ rateHistory: [] }, () => {
      renderHistory([]);
    });
  });

  // Prediction Logic
  const predictBtn = document.getElementById('predict-btn');
  const predictionCircle = document.getElementById('prediction-circle');
  const predictionDirection = document.getElementById('prediction-direction');
  const predictionText = document.getElementById('prediction-text');
  const confidenceFill = document.getElementById('confidence-fill');
  const confidenceValue = document.getElementById('confidence-value');

  predictBtn.addEventListener('click', () => {
    runPrediction();
  });

  // --- Functions ---

  function fetchRates() {
    // SIMULATED API CALL
    // In a real app, you would fetch from an API like:
    // fetch('https://api.metalpriceapi.com/v1/latest?api_key=YOUR_KEY&base=INR&currencies=XAU')
    
    // Simulating a price between 71,000 and 73,000 for 24K (10g)
    const basePrice = 72000;
    const variation = Math.floor(Math.random() * 1000) - 500; // +/- 500
    const price24k = basePrice + variation;
    const price22k = Math.floor(price24k * 0.916); // 91.6% purity

    // Simulating trends
    const trendChange = (Math.random() * 2 - 1).toFixed(2); // -1.00 to +1.00%
    
    updateUI(price24k, price22k, trendChange);
    saveToHistory(price24k);
  }

  function updateUI(p24, p22, trend) {
    price24kEl.textContent = p24.toLocaleString('en-IN');
    price22kEl.textContent = p22.toLocaleString('en-IN');

    const trendClass = trend > 0 ? 'trend-up' : (trend < 0 ? 'trend-down' : 'trend-neutral');
    const trendIcon = trend > 0 ? '▲' : (trend < 0 ? '▼' : '−');

    // Update 24k Trend
    trend24kEl.className = `trend-indicator ${trendClass}`;
    trend24kEl.innerHTML = `<span class="trend-icon">${trendIcon}</span> <span class="trend-value">${Math.abs(trend)}%</span>`;

    // Update 22k Trend (mimicking 24k for simplicity)
    trend22kEl.className = `trend-indicator ${trendClass}`;
    trend22kEl.innerHTML = `<span class="trend-icon">${trendIcon}</span> <span class="trend-value">${Math.abs(trend)}%</span>`;
  }

  function saveToHistory(price) {
    chrome.storage.local.get(['rateHistory'], (result) => {
      let history = result.rateHistory || [];
      const newEntry = {
        price: price,
        date: new Date().toLocaleString('en-IN', { 
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
        })
      };
      
      // Add to beginning
      history.unshift(newEntry);
      
      // Keep last 20 entries
      if (history.length > 20) history = history.slice(0, 20);

      chrome.storage.local.set({ rateHistory: history }, () => {
        renderHistory(history);
      });
    });
  }

  function renderHistory(history) {
    historyList.innerHTML = '';
    
    if (!history || history.length === 0) {
      historyList.innerHTML = '<div class="empty-state" style="padding: 20px; text-align: center; color: var(--text-muted);">No history available</div>';
      return;
    }

    history.forEach(item => {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <span class="history-date">${item.date}</span>
        <span class="history-price">₹${item.price.toLocaleString('en-IN')}</span>
      `;
      historyList.appendChild(div);
    });
  }

  function runPrediction() {
    // Reset
    predictionCircle.className = 'prediction-circle';
    predictionDirection.textContent = '--';
    confidenceFill.style.width = '0%';
    confidenceValue.textContent = '0%';
    predictionText.textContent = 'Analyzing global market trends...';

    // Simulate processing time
    setTimeout(() => {
      const isBullish = Math.random() > 0.5;
      const confidence = Math.floor(Math.random() * (95 - 65) + 65); // 65-95%
      
      if (isBullish) {
        predictionCircle.className = 'prediction-circle up';
        predictionDirection.textContent = 'BUY';
        predictionText.textContent = 'Market sentiment is positive. Prices are expected to rise in the next 24 hours.';
      } else {
        predictionCircle.className = 'prediction-circle down';
        predictionDirection.textContent = 'SELL'; // or WAIT
        predictionText.textContent = 'Market sentiment is bearish. Prices might correct or drop slightly.';
      }

      confidenceFill.style.width = `${confidence}%`;
      confidenceValue.textContent = `${confidence}%`;
    }, 1500);
  }
});
