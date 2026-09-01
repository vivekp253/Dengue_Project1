const modelFields = [
  { name: 'Gender', label: 'Gender', type: 'select', required: true, options: ['Male', 'Female'] },
  { name: 'Age', label: 'Age', type: 'number', required: true, step: '1', min: '0' },
  { name: 'Haemoglobin', label: 'Haemoglobin', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'ESR', label: 'ESR', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'WBC', label: 'WBC', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'Neutrophil', label: 'Neutrophil', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'Lymphocyte', label: 'Lymphocyte', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'Monocyte', label: 'Monocyte', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'Eosinophil', label: 'Eosinophil', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'Basophil', label: 'Basophil', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'RBC', label: 'RBC', type: 'number', required: true, step: '0.01', min: '0' },
  { name: 'Platelets', label: 'Platelets', type: 'number', required: true, step: '0.01', min: '0' }
];

const cbcReferenceData = {
  Haemoglobin: { unit: 'g/dL', range: [13.0, 17.5], icon: '🩸', normalRange: '13.0 - 17.5' },
  ESR: { unit: 'mm/hr', range: [0, 20], icon: '🩺', normalRange: '0 - 20' },
  WBC: { unit: '10³/µL', range: [4.0, 11.0], icon: '🧬', normalRange: '4.0 - 11.0' },
  Neutrophil: { unit: '%', range: [40, 60], icon: '🧪', normalRange: '40 - 60' },
  Lymphocyte: { unit: '%', range: [20, 40], icon: '🧫', normalRange: '20 - 40' },
  Monocyte: { unit: '%', range: [2, 8], icon: '🧾', normalRange: '2 - 8' },
  Eosinophil: { unit: '%', range: [1, 4], icon: '🩹', normalRange: '1 - 4' },
  Basophil: { unit: '%', range: [0, 1], icon: '🩺', normalRange: '0 - 1' },
  RBC: { unit: '10⁶/µL', range: [4.5, 5.9], icon: '🧠', normalRange: '4.5 - 5.9' },
  Platelets: { unit: '10³/µL', range: [150, 450], icon: '🩸', normalRange: '150 - 450' }
};

const sampleProfiles = {
  positive: {
    Gender: 'Male',
    Age: '35',
    Haemoglobin: '11.8',
    ESR: '22',
    WBC: '3.5',
    Neutrophil: '65',
    Lymphocyte: '27',
    Monocyte: '6',
    Eosinophil: '1.8',
    Basophil: '0.8',
    RBC: '4.7',
    Platelets: '95'
  },
  negative: {
    Gender: 'Female',
    Age: '28',
    Haemoglobin: '14.5',
    ESR: '8',
    WBC: '7.8',
    Neutrophil: '52',
    Lymphocyte: '35',
    Monocyte: '6',
    Eosinophil: '2.3',
    Basophil: '0.8',
    RBC: '5.2',
    Platelets: '280'
  }
};

const projectInfo = {
  accuracy: '98%',
  accuracyDescription: 'Validated Stacking Ensemble model performance on CBC dataset.',
  modelName: 'Stacking Ensemble',
  algorithms: 'Random Forest + XGBoost + LightGBM',
  features: '12 CBC Features',
  featureDescription: 'Age, Gender, Haemoglobin, ESR, WBC, Neutrophil, Lymphocyte, Monocyte, Eosinophil, Basophil, RBC and Platelets.',
  analysis: 'Real-time',
  analysisDescription: 'Prediction generated immediately after CBC submission.',
  projectTitle: 'AI-Based Dengue Prediction System',
  version: 'Version 1.0',
  dataset: 'CBC Dataset'
};

const storageKeys = {
  theme: 'medaiTheme',
  history: 'medaiPredictionHistory'
};

let currentPredictionRecord = null;

function getStoredTheme() {
  return window.localStorage.getItem(storageKeys.theme) || 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
}

function saveTheme(theme) {
  window.localStorage.setItem(storageKeys.theme, theme);
}

function getHistory() {
  try {
    return JSON.parse(window.localStorage.getItem(storageKeys.history) || '[]');
  } catch (error) {
    return [];
  }
}

function setHistory(history) {
  window.localStorage.setItem(storageKeys.history, JSON.stringify(history.slice(0, 5)));
}

function updateProjectInfo() {
  const heroTitle = document.getElementById('project-hero-title');
  const heroDescription = document.getElementById('project-hero-description');
  const accuracyValue = document.getElementById('project-accuracy-value');
  const accuracyDescription = document.getElementById('project-accuracy-description');
  const featureValue = document.getElementById('project-feature-value');
  const featureDescription = document.getElementById('project-feature-description');
  const modelValue = document.getElementById('project-model-value');
  const algorithmsValue = document.getElementById('project-algorithms');
  const analysisValue = document.getElementById('project-analysis-value');
  const analysisDescription = document.getElementById('project-analysis-description');
  const featureLabel = document.getElementById('project-feature-label');
  const featureDetail = document.getElementById('project-feature-detail');
  const projectTitle = document.getElementById('project-title');
  const projectDataset = document.getElementById('project-dataset');
  const projectVersion = document.getElementById('project-version');

  if (heroTitle) heroTitle.textContent = projectInfo.projectTitle;
  if (heroDescription) heroDescription.textContent = projectInfo.accuracyDescription;
  if (accuracyValue) accuracyValue.textContent = projectInfo.accuracy;
  if (accuracyDescription) accuracyDescription.textContent = projectInfo.accuracyDescription;
  if (featureValue) featureValue.textContent = projectInfo.features;
  if (featureDescription) featureDescription.textContent = projectInfo.featureDescription;
  if (modelValue) modelValue.textContent = projectInfo.modelName;
  if (algorithmsValue) algorithmsValue.textContent = projectInfo.algorithms;
  if (analysisValue) analysisValue.textContent = projectInfo.analysis;
  if (analysisDescription) analysisDescription.textContent = projectInfo.analysisDescription;
  if (featureLabel) featureLabel.textContent = `${projectInfo.projectTitle} View`;
  if (featureDetail) featureDetail.textContent = projectInfo.algorithms;
  if (projectTitle) projectTitle.textContent = projectInfo.projectTitle;
  if (projectDataset) projectDataset.textContent = projectInfo.dataset;
  if (projectVersion) projectVersion.textContent = projectInfo.version;
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  window.requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 3200);
}

function setPresentationMode(enabled) {
  const body = document.body;
  const button = document.getElementById('presentation-toggle');
  const quickActions = document.getElementById('quick-actions-section');
  const historySection = document.getElementById('prediction-history-section');
  const reportActions = document.querySelector('.report-actions');
  const formActionGroup = document.querySelector('.form-action-group');

  body.classList.toggle('presentation-active', enabled);
  if (button) {
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = enabled ? 'Exit Presentation' : 'Presentation Mode';
  }
  if (quickActions) {
    quickActions.style.display = enabled ? 'none' : '';
  }
  if (historySection) {
    historySection.style.display = enabled ? 'none' : '';
  }
  if (reportActions) {
    reportActions.style.display = enabled ? 'none' : '';
  }
  if (formActionGroup) {
    formActionGroup.style.display = enabled ? 'none' : '';
  }
}

function togglePresentationMode() {
  const body = document.body;
  setPresentationMode(!body.classList.contains('presentation-active'));
}

function buildSmartInsights(formData, prediction, abnormalCounts) {
  const insights = [];
  const positive = String(prediction).toLowerCase().includes('positive');
  const platelets = Number(formData.get('Platelets') || 0);
  const wbc = Number(formData.get('WBC') || 0);
  const lymphocyte = Number(formData.get('Lymphocyte') || 0);
  const haemoglobin = Number(formData.get('Haemoglobin') || 0);

  if (!Number.isNaN(platelets)) {
    if (platelets < 150) {
      insights.push('Low platelet count contributes significantly to the prediction.');
    } else if (platelets <= 220) {
      insights.push('Platelet level is within the lower end of normal range and should be monitored.');
    } else {
      insights.push('Platelet count is stable and supportive of clinical confidence.');
    }
  }

  if (!Number.isNaN(wbc)) {
    if (wbc < 4) {
      insights.push('WBC is slightly low, which can be associated with viral infection risk.');
    } else if (wbc <= 11) {
      insights.push('Elevated WBC remains within acceptable limits for this CBC profile.');
    } else {
      insights.push('WBC is elevated and may suggest an immune response.');
    }
  }

  if (!Number.isNaN(lymphocyte)) {
    if (lymphocyte < 20) {
      insights.push('Reduced lymphocyte percentage may reflect a dengue-like immune pattern.');
    } else if (lymphocyte <= 40) {
      insights.push('Lymphocyte percentage is within expected clinical range.');
    } else {
      insights.push('Elevated lymphocyte fraction may indicate viral immune activation.');
    }
  }

  if (abnormalCounts.abnormal >= 2 && positive) {
    insights.push('Overall CBC pattern resembles dengue-associated changes.');
  } else if (!positive && abnormalCounts.abnormal === 0) {
    insights.push('CBC pattern is stable and not strongly associated with dengue.');
  }

  if (insights.length === 0) {
    insights.push('The CBC profile appears balanced with no high-risk deviations detected.');
  }

  return insights.slice(0, 5);
}

function buildReportPayload(formData, data) {
  return {
    timestamp: new Date().toISOString(),
    patient: {
      gender: formData.get('Gender') || null,
      age: formData.get('Age') || null
    },
    cbc: Object.keys(cbcReferenceData).reduce((result, name) => {
      result[name] = formData.get(name) || null;
      return result;
    }, {}),
    prediction: data.prediction || null,
    confidence_percent: Number(data.confidence_percent) || 0,
    ai_summary: document.getElementById('ai-summary-text')?.textContent || null,
    risk_level: document.getElementById('risk-level')?.textContent || null,
    health_score: document.getElementById('health-score-text')?.textContent || '0',
    recommendation: document.getElementById('recommendation-text')?.textContent || null,
    report: {
      gender: document.getElementById('report-gender')?.textContent || null,
      age: document.getElementById('report-age')?.textContent || null,
      prediction: document.getElementById('report-prediction')?.textContent || null,
      confidence: document.getElementById('report-confidence')?.textContent || null,
      risk: document.getElementById('report-risk')?.textContent || null,
      health_score: document.getElementById('report-health-score')?.textContent || null,
      recommendation: document.getElementById('report-recommendation')?.textContent || null
    }
  };
}

function storeHistoryEntry(formData, data, healthScore, riskLabel) {
  const history = getHistory();
  const entry = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    prediction: data.prediction || '—',
    confidence: Number(data.confidence_percent) || 0,
    risk: riskLabel || document.getElementById('dashboard-stat-risk')?.textContent || '—',
    healthScore: healthScore || Number(document.getElementById('health-score-text')?.textContent) || 0,
    formValues: Object.fromEntries(formData.entries()),
    data: { ...data }
  };

  history.unshift(entry);
  setHistory(history);
  renderHistory();
}

function getCbcStatus(name, numericValue) {
  const definition = cbcReferenceData[name];
  if (!definition || Number.isNaN(numericValue)) {
    return { badge: '⚠ Borderline', badgeClass: 'borderline', statusText: 'Borderline' };
  }

  const [min, max] = definition.range;
  const span = max - min;
  const lowBorder = min - span * 0.08;
  const highBorder = max + span * 0.08;

  if (numericValue >= min && numericValue <= max) {
    return { badge: '✓ Normal', badgeClass: 'normal', statusText: 'Normal' };
  }

  if (numericValue >= lowBorder && numericValue < min) {
    return { badge: '⚠ Borderline', badgeClass: 'borderline', statusText: 'Borderline' };
  }

  if (numericValue > max && numericValue <= highBorder) {
    return { badge: '⚠ Borderline', badgeClass: 'borderline', statusText: 'Borderline' };
  }

  if (numericValue < lowBorder) {
    return { badge: '✖ Low', badgeClass: 'abnormal', statusText: 'Low' };
  }

  return { badge: '✖ High', badgeClass: 'abnormal', statusText: 'High' };
}

function renderCbcSummary(formData) {
  const container = document.getElementById('cbc-summary-grid');
  if (!container) return;
  container.innerHTML = '';

  Object.keys(cbcReferenceData).forEach((name) => {
    const definition = cbcReferenceData[name];
    const rawValue = formData.get(name);
    const value = rawValue ? Number(rawValue) : null;
    const { badge, badgeClass } = getCbcStatus(name, value);
    const displayValue = value !== null && !Number.isNaN(value) ? value : '—';

    const card = document.createElement('article');
    card.className = `cbc-card ${badgeClass}`;
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <div class="cbc-card-icon" aria-hidden="true">${definition.icon}</div>
      <div>
        <h5>${name}</h5>
        <div class="cbc-value">${displayValue} ${definition.unit}</div>
      </div>
      <div class="cbc-meta">
        <span>${definition.normalRange} ${definition.unit}</span>
        <span class="cbc-status ${badgeClass}">${badge}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

function updateAiSummary(prediction) {
  const summary = document.getElementById('ai-summary-text');
  if (!summary) return;
  const positive = String(prediction).toLowerCase().includes('positive');
  const text = positive
    ? 'High likelihood of dengue infection detected.'
    : 'CBC parameters do not indicate dengue infection.';
  summary.textContent = text;

  const reportSummary = document.getElementById('report-ai-summary');
  if (reportSummary) {
    reportSummary.textContent = text;
  }
}

function computeHealthScore(formData, confidence) {
  const values = Object.keys(cbcReferenceData).map((name) => {
    const raw = formData.get(name);
    return raw ? Number(raw) : null;
  });
  const statuses = values.map((value, index) => {
    const name = Object.keys(cbcReferenceData)[index];
    return getCbcStatus(name, value).badgeClass;
  });
  const abnormalCount = statuses.filter((status) => status === 'abnormal').length;
  const borderlineCount = statuses.filter((status) => status === 'borderline').length;
  let score = confidence;
  score -= abnormalCount * 8;
  score -= borderlineCount * 4;
  score = Math.max(0, Math.min(100, score));
  return score;
}

function computeHealthLevel(score) {
  if (score >= 90) return { label: 'Excellent', theme: 'excellent' };
  if (score >= 70) return { label: 'Good', theme: 'good' };
  if (score >= 50) return { label: 'Moderate', theme: 'moderate' };
  return { label: 'Critical', theme: 'critical' };
}

function computeRiskPosition(confidence, statuses, prediction) {
  const abnormalCount = statuses.filter((status) => status === 'abnormal').length;
  const positive = String(prediction).toLowerCase().includes('positive');
  if (positive && confidence >= 90 && abnormalCount >= 2) {
    return { label: 'Critical Risk', position: '90%' };
  }
  if (positive && (confidence >= 75 || abnormalCount >= 1)) {
    return { label: 'High Risk', position: '65%' };
  }
  if (!positive && abnormalCount >= 2) {
    return { label: 'Moderate Risk', position: '42%' };
  }
  if (!positive && abnormalCount <= 1) {
    return { label: 'Low Risk', position: '18%' };
  }
  return { label: 'Moderate Risk', position: '42%' };
}

function buildExplanationList(formData, prediction) {
  const explanation = [];
  const positive = String(prediction).toLowerCase().includes('positive');
  Object.keys(cbcReferenceData).forEach((name) => {
    const raw = formData.get(name);
    const value = raw ? Number(raw) : null;
    const { badgeClass, statusText } = getCbcStatus(name, value);
    if (badgeClass === 'abnormal') {
      const prefix = statusText === 'Low' ? 'is below the normal range' : 'is above the normal range';
      explanation.push(`${name} ${prefix}.`);
    } else if (badgeClass === 'borderline') {
      explanation.push(`${name} is near the boundary of the normal range.`);
    }
  });
  if (explanation.length === 0) {
    explanation.push(positive
      ? 'Most CBC parameters are within normal range, but clinical context suggests dengue indicators.'
      : 'CBC parameters remain within acceptable ranges. No major dengue indicators detected.');
  } else if (!positive) {
    explanation.push('These findings do not strongly indicate dengue infection in the current context.');
  } else {
    explanation.push('These findings increase the likelihood of dengue infection.');
  }
  return explanation;
}

function buildParameterInsight(name, value) {
  const definition = cbcReferenceData[name];
  const { badgeClass, statusText } = getCbcStatus(name, value);
  const displayValue = value !== null && !Number.isNaN(value) ? value : '—';
  const interpretationMap = {
    Platelets: {
      Low: 'Low platelet count is commonly associated with dengue infection.',
      High: 'High platelet count is less commonly observed in dengue, monitor changes.'
    },
    WBC: {
      Low: 'Reduced WBC count may reflect viral infection or bone marrow suppression.',
      High: 'Elevated WBC count may indicate infection or inflammation outside dengue.'
    },
    Lymphocyte: {
      High: 'Elevated lymphocyte percentage can reflect immune response to viral infection.',
      Low: 'Lower lymphocyte values may indicate immune suppression or early infection.'
    },
    ESR: {
      High: 'Elevated ESR suggests inflammation, which may occur in dengue.',
      Low: 'ESR below normal is typically not clinically significant.'
    }
  };
  const baseInterpretation = interpretationMap[name]?.[statusText] || {
    Normal: 'This parameter is within the expected range for healthy CBC values.',
    Borderline: 'This parameter is slightly outside the normal range and should be monitored.',
    Low: 'This parameter is below normal and requires clinical attention.',
    High: 'This parameter is above normal and requires clinical attention.'
  }[statusText];
  return {
    name,
    value: `${displayValue} ${definition.unit}`,
    range: `${definition.normalRange} ${definition.unit}`,
    status: statusText,
    badgeClass,
    interpretation: baseInterpretation
  };
}

function buildRecommendations(prediction) {
  const positive = String(prediction).toLowerCase().includes('positive');
  return positive ? [
    'Maintain hydration',
    'Consult physician immediately',
    'Repeat CBC within 24 hours',
    'Monitor platelet count'
  ] : [
    'Continue monitoring symptoms',
    'Maintain hydration',
    'Seek medical advice if fever persists'
  ];
}

function computeFeatureContributions(formData) {
  return Object.keys(cbcReferenceData)
    .map((name) => {
      const raw = formData.get(name);
      const value = raw ? Number(raw) : null;
      const { badgeClass, statusText } = getCbcStatus(name, value);
      const range = cbcReferenceData[name].range;
      const mid = (range[0] + range[1]) / 2;
      const distance = value !== null && Number.isFinite(value)
        ? Math.min(1, Math.abs(value - mid) / Math.max(mid, 1))
        : 0;
      const baseScore = badgeClass === 'abnormal' ? 100 : badgeClass === 'borderline' ? 62 : 26;
      const importance = Math.round(Math.max(24, baseScore + distance * 18));
      return { name, statusText, badgeClass, value, importance };
    })
    .sort((a, b) => b.importance - a.importance)
    .slice(0, 5);
}

function buildDecisionFlow(prediction, confidence, abnormalCounts) {
  const positive = String(prediction).toLowerCase().includes('positive');
  const flow = [
    'The AI first evaluated key CBC features and their deviation from clinical norms.',
    `It then combined these signals with the prediction confidence of ${confidence}% to assess overall risk.`
  ];

  if (positive) {
    flow.push(abnormalCounts.abnormal >= 2
      ? 'Multiple abnormal markers increased the dengue risk assessment.'
      : 'Borderline findings support a cautious follow-up in a positive prediction.');
  } else {
    flow.push(abnormalCounts.abnormal === 0
      ? 'Normal CBC values supported a low dengue risk assessment.'
      : 'Minor abnormalities were present, but overall risk remains low.');
  }

  return flow;
}

function buildFeatureImportanceHtml(contributions) {
  return contributions.map((item) => `
    <div class="importance-row">
      <div class="importance-meta">
        <strong>${item.name}</strong>
        <span class="${item.badgeClass}">${item.statusText}</span>
      </div>
      <div class="importance-bar-wrap" aria-hidden="true">
        <div class="importance-bar" style="width: ${item.importance}%;"></div>
      </div>
    </div>
  `).join('');
}

function buildEducationNotes() {
  return [
    'Feature priority is derived from CBC abnormalities and model confidence.',
    'The AI explains risk through platelet trends, WBC, ESR and differential counts.',
    'A lower health score reflects greater deviation from normal CBC ranges.',
    'This dashboard is for clinical support and should not replace diagnostic assessment.'
  ];
}

function renderAnalyticsDashboard(formData, data) {
  const dashboard = document.getElementById('ai-dashboard');
  if (!dashboard) return;

  const confidence = Number(data.confidence_percent) || 0;
  const prediction = data.prediction || '—';
  const statuses = Object.keys(cbcReferenceData).map((name) => {
    const raw = formData.get(name);
    return getCbcStatus(name, raw ? Number(raw) : null).badgeClass;
  });

  const healthScore = computeHealthScore(formData, confidence);
  const healthLevel = computeHealthLevel(healthScore);
  const riskPosition = computeRiskPosition(confidence, statuses, prediction);
  const abnormalCounts = {
    normal: statuses.filter((status) => status === 'normal').length,
    borderline: statuses.filter((status) => status === 'borderline').length,
    abnormal: statuses.filter((status) => status === 'abnormal').length
  };
  const explanation = buildExplanationList(formData, prediction);
  const insights = Object.keys(cbcReferenceData).map((name) => buildParameterInsight(name, formData.get(name) ? Number(formData.get(name)) : null));
  const recommendations = buildRecommendations(prediction);
  const smartInsights = buildSmartInsights(formData, prediction, abnormalCounts);
  const cbcStatusLabel = `${abnormalCounts.abnormal} Abnormal / ${abnormalCounts.borderline} Borderline`;

  document.getElementById('dashboard-stat-prediction').textContent = prediction;
  document.getElementById('dashboard-stat-confidence').textContent = `${confidence}%`;
  document.getElementById('dashboard-stat-health').textContent = `${healthScore}%`;
  document.getElementById('dashboard-stat-risk').textContent = riskPosition.label;
  document.getElementById('dashboard-stat-cbc-status').textContent = cbcStatusLabel;

  const scoreText = document.getElementById('health-score-text');
  const scoreLevel = document.getElementById('health-score-level');
  const scoreCircle = document.getElementById('health-score-circle');
  const riskText = document.getElementById('dashboard-risk-text');
  const riskIndicator = document.getElementById('risk-meter-indicator');

  if (scoreText) scoreText.textContent = `${healthScore}`;
  if (scoreLevel) scoreLevel.textContent = healthLevel.label;
  if (scoreCircle) {
    const circumference = 2 * Math.PI * Number(scoreCircle.getAttribute('r'));
    const offset = circumference - (circumference * healthScore) / 100;
    scoreCircle.style.strokeDashoffset = offset;
    scoreCircle.style.stroke = healthLevel.theme === 'excellent' ? '#16a34a' : healthLevel.theme === 'good' ? '#0ea5e9' : healthLevel.theme === 'moderate' ? '#f59e0b' : '#dc2626';
  }
  if (riskText) riskText.textContent = riskPosition.label;
  if (riskIndicator) riskIndicator.style.left = riskPosition.position;

  document.getElementById('dashboard-abnormal-normal').textContent = abnormalCounts.normal;
  document.getElementById('dashboard-abnormal-borderline').textContent = abnormalCounts.borderline;
  document.getElementById('dashboard-abnormal-abnormal').textContent = abnormalCounts.abnormal;

  const explanationList = document.getElementById('dashboard-explanation-list');
  if (explanationList) {
    explanationList.innerHTML = explanation.map((item) => `<li>${item}</li>`).join('');
  }

  const contributions = computeFeatureContributions(formData);
  const decisionFlow = buildDecisionFlow(prediction, confidence, abnormalCounts);
  const educationNotes = buildEducationNotes();

  const featureImportance = document.getElementById('dashboard-feature-importance');
  if (featureImportance) {
    featureImportance.innerHTML = buildFeatureImportanceHtml(contributions);
  }

  const decisionFlowList = document.getElementById('dashboard-decision-flow');
  if (decisionFlowList) {
    decisionFlowList.innerHTML = decisionFlow.map((item) => `<li>${item}</li>`).join('');
  }

  const educationNotesList = document.getElementById('dashboard-education-notes');
  if (educationNotesList) {
    educationNotesList.innerHTML = educationNotes.map((item) => `<li>${item}</li>`).join('');
  }

  const emptyState = document.getElementById('empty-state');
  if (emptyState) {
    emptyState.hidden = true;
  }

  dashboard.hidden = false;
  dashboard.classList.add('visible');
}

function renderMedicalReport(formData, data) {
  const reportSection = document.getElementById('medical-report');
  if (!reportSection) return;

  const gender = formData.get('Gender') || '—';
  const age = formData.get('Age') || '—';
  const dateTime = new Date().toLocaleString();

  const prediction = data.prediction || '—';
  const confidence = Number(data.confidence_percent) || 0;
  const riskLevel = document.getElementById('risk-level')?.textContent || '—';
  const recommendation = document.getElementById('report-recommendation')?.textContent || document.getElementById('recommendation-text')?.textContent || '—';
  const healthScore = document.getElementById('health-score-text')?.textContent || '—';

  document.getElementById('report-gender').textContent = gender;
  document.getElementById('report-age').textContent = age;
  document.getElementById('report-date').textContent = dateTime;
  document.getElementById('report-prediction').textContent = prediction;
  document.getElementById('report-confidence').textContent = `${confidence}%`;
  document.getElementById('report-risk').textContent = riskLevel;
  document.getElementById('report-recommendation').textContent = recommendation;
  document.getElementById('report-health-score').textContent = `${healthScore}%`;

  const tableBody = document.getElementById('report-table-body');
  if (!tableBody) return;
  tableBody.innerHTML = '';

  Object.keys(cbcReferenceData).forEach((name) => {
    const definition = cbcReferenceData[name];
    const rawValue = formData.get(name);
    const numericValue = rawValue ? Number(rawValue) : null;
    const { statusText, badgeClass } = getCbcStatus(name, numericValue);
    const displayValue = numericValue !== null && !Number.isNaN(numericValue) ? numericValue : '—';
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${name}</td>
      <td>${displayValue}</td>
      <td>${definition.unit}</td>
      <td>${definition.normalRange} ${definition.unit}</td>
      <td class="status-cell ${badgeClass}">${statusText}</td>
    `;
    tableBody.appendChild(row);
  });

  reportSection.hidden = false;
  reportSection.classList.add('visible');
}

function printMedicalReport() {
  window.print();
}

function downloadMedicalReport() {
  window.print();
}

function exportPredictionJson() {
  if (!currentPredictionRecord) {
    showToast('No report available to export.', 'error');
    return;
  }

  const blob = new Blob([JSON.stringify(currentPredictionRecord.reportPayload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `MedAI-prediction-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('Report exported successfully.', 'success');
}

function createHistoryCard(entry) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'history-card';
  button.setAttribute('aria-label', `Open history entry from ${entry.date}`);
  button.innerHTML = `
    <div>
      <h4>${entry.prediction}</h4>
      <small>${entry.date}</small>
      <div class="history-metrics">
        <span>Confidence: ${entry.confidence}%</span>
        <span>Risk: ${entry.risk}</span>
        <span>Health: ${entry.healthScore}%</span>
      </div>
    </div>
    <span>Open</span>
  `;
  button.addEventListener('click', () => restorePredictionFromHistory(entry));
  return button;
}

function renderHistory() {
  const historyList = document.getElementById('history-list');
  const emptyState = document.getElementById('history-empty');
  if (!historyList || !emptyState) return;

  const history = getHistory();
  historyList.innerHTML = '';
  if (history.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  history.slice(0, 5).forEach((entry) => {
    historyList.appendChild(createHistoryCard(entry));
  });
}

function buildFormDataFromObject(values) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    formData.set(key, value);
  });
  return formData;
}

function restorePredictionFromHistory(entry) {
  const form = document.getElementById('prediction-form');
  if (!form) return;

  Object.entries(entry.formValues).forEach(([name, value]) => {
    const field = form.elements[name];
    if (field) field.value = value;
  });

  const formData = buildFormDataFromObject(entry.formValues);
  renderCbcSummary(formData);
  updateAiSummary(entry.prediction);
  renderAnalyticsDashboard(formData, entry.data);
  renderMedicalReport(formData, entry.data);
  updateResultIcon(entry.data.status === 'success' ? 'success' : 'neutral');
  document.getElementById('result-status').textContent = 'Loaded from history';
  document.getElementById('result-text').textContent = entry.prediction;
  document.getElementById('confidence-text').textContent = `${entry.confidence}%`;
  document.getElementById('risk-level').textContent = entry.risk;
  document.getElementById('recommendation-text').textContent = entry.data.prediction === 'Dengue Positive' ? 'Immediate medical consultation is recommended.' : 'No dengue detected. Continue monitoring symptoms if necessary.';
  currentPredictionRecord = {
    reportPayload: buildReportPayload(formData, entry.data),
    formValues: entry.formValues,
    data: { ...entry.data },
    prediction: entry.prediction,
    confidence: entry.confidence,
    riskLabel: entry.risk,
    healthScore: entry.healthScore
  };
  showToast('Prediction history loaded.', 'success');
}

function downloadMedicalReport() {
  window.print();
}

function loadSampleData(type) {
  const profile = sampleProfiles[type];
  if (!profile) return;

  const form = document.getElementById('prediction-form');
  if (!form) return;

  Object.entries(profile).forEach(([name, value]) => {
    const field = form.elements[name];
    if (field) field.value = value;
  });

  renderCbcSummary(buildFormDataFromObject(profile));
  updateAiSummary('Sample values loaded. Submit to analyze prediction.');
  showToast(`${type === 'positive' ? 'Dengue Positive' : 'Dengue Negative'} sample loaded.`, 'success');
}

function clearPredictionUI() {
  const resultStatus = document.getElementById('result-status');
  const resultText = document.getElementById('result-text');
  const confidenceText = document.getElementById('confidence-text');
  const guidanceText = document.getElementById('guidance-text');
  const riskLevel = document.getElementById('risk-level');
  const recommendationText = document.getElementById('recommendation-text');
  const dashboard = document.getElementById('ai-dashboard');
  const reportSection = document.getElementById('medical-report');
  const emptyState = document.getElementById('empty-state');

  if (resultStatus) resultStatus.textContent = 'Awaiting input';
  if (resultText) resultText.textContent = 'No prediction yet';
  if (confidenceText) confidenceText.textContent = '—';
  if (guidanceText) guidanceText.textContent = 'Submit CBC values to view the model\'s assessment.';
  if (riskLevel) riskLevel.textContent = 'Pending';
  if (recommendationText) recommendationText.textContent = 'Provide CBC data for a personalized next step.';
  if (dashboard) dashboard.hidden = true;
  if (reportSection) reportSection.hidden = true;
  if (emptyState) emptyState.hidden = false;
  if (currentPredictionRecord) currentPredictionRecord = null;
}

function resetForm() {
  const form = document.getElementById('prediction-form');
  if (!form) return;
  form.reset();
  renderCbcSummary(new FormData(form));
  updateAiSummary('Enter values and submit to generate a prediction summary.');
  clearPredictionUI();
  const formError = document.getElementById('form-error');
  if (formError) formError.textContent = '';
  showToast('Form reset successfully.', 'success');
}

function toggleTheme() {
  const current = getStoredTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  saveTheme(next);
  showToast(`Theme changed to ${next}.`, 'success');
}

function updateLoadingProgress(targetPercent) {
  const bar = document.getElementById('loader-progress');
  if (!bar) return;
  const start = Number(bar.style.width.replace('%', '')) || 0;
  const end = Math.min(100, Math.max(0, targetPercent));
  const startTime = performance.now();
  const duration = 600;

  function step(timestamp) {
    const progress = Math.min(1, (timestamp - startTime) / duration);
    bar.style.width = `${Math.round(start + (end - start) * progress)}%`;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function showLoading(show) {
  const overlay = document.getElementById('loading-overlay');
  const globalOverlay = document.getElementById('global-loading-overlay');
  const resultCard = document.getElementById('result-card');
  if (!overlay || !globalOverlay || !resultCard) return;

  if (show) {
    overlay.classList.remove('hidden');
    globalOverlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    globalOverlay.setAttribute('aria-hidden', 'false');
    resultCard.classList.remove('fade-in');
    updateLoadingProgress(54);
    setTimeout(() => updateLoadingProgress(88), 260);
  } else {
    overlay.classList.add('hidden');
    globalOverlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');
    globalOverlay.setAttribute('aria-hidden', 'true');
    updateLoadingProgress(100);
    setTimeout(() => {
      if (overlay.classList.contains('hidden')) overlay.setAttribute('aria-hidden', 'true');
      if (globalOverlay.classList.contains('hidden')) globalOverlay.setAttribute('aria-hidden', 'true');
    }, 300);
  }
}

function buildFormFields() {
  const container = document.getElementById('field-grid');
  if (!container) return;

  modelFields.forEach((field) => {
    const group = document.createElement('div');
    group.className = 'field-group';

    const label = document.createElement('label');
    label.setAttribute('for', field.name);
    label.textContent = field.label;

    let input;
    if (field.type === 'select') {
      input = document.createElement('select');
      field.options.forEach((option) => {
        const opt = document.createElement('option');
        opt.value = option;
        opt.textContent = option;
        input.appendChild(opt);
      });
    } else {
      input = document.createElement('input');
      input.type = field.type;
      input.placeholder = field.placeholder || '';
      input.step = field.step || 'any';
      input.min = field.min || '';
    }

    input.id = field.name;
    input.name = field.name;
    input.required = Boolean(field.required);

    group.appendChild(label);
    group.appendChild(input);
    container.appendChild(group);
  });
}

function setFieldError(field, message) {
  const group = field.closest('.field-group');
  if (!group) return;

  const input = group.querySelector('input, select');
  if (!input) return;

  if (message) {
    input.classList.add('invalid');
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
  }
}

function animateNumber(element, target) {
  const startValue = Number(element.textContent.replace('%', '').trim()) || 0;
  const endValue = Math.max(0, Math.min(100, Math.round(target)));
  const duration = 900;
  const startTime = performance.now();

  function step(timestamp) {
    const progress = Math.min(1, (timestamp - startTime) / duration);
    const current = Math.round(startValue + (endValue - startValue) * progress);
    element.textContent = `${current}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function setConfidenceRing(value) {
  const circle = document.getElementById('confidence-circle');
  if (!circle) return;

  const circumference = 2 * Math.PI * Number(circle.getAttribute('r'));
  const offset = circumference - (circumference * Math.max(0, Math.min(100, value))) / 100;
  circle.style.strokeDashoffset = offset;
}

function updateRiskAndRecommendation(confidence, prediction) {
  const riskLevel = document.getElementById('risk-level');
  const recommendationText = document.getElementById('recommendation-text');
  const statusPill = document.getElementById('result-status');

  if (!riskLevel || !recommendationText || !statusPill) return;

  const value = Number(confidence);
  const positive = String(prediction).toLowerCase().includes('positive');

  if (value >= 95) {
    riskLevel.textContent = 'High Confidence';
    statusPill.classList.remove('warning', 'error');
    statusPill.classList.add('success');
    statusPill.textContent = positive ? 'Closure strong' : 'Prediction strong';
  } else if (value >= 80) {
    riskLevel.textContent = 'Moderate Confidence';
    statusPill.classList.remove('success', 'error');
    statusPill.classList.add('warning');
    statusPill.textContent = positive ? 'Moderate evidence' : 'Moderate evidence';
  } else {
    riskLevel.textContent = 'Low Confidence';
    statusPill.classList.remove('success', 'warning');
    statusPill.classList.add('error');
    statusPill.textContent = positive ? 'Low evidence' : 'Low evidence';
  }

  if (String(prediction).toLowerCase().includes('positive')) {
    recommendationText.textContent = 'Immediate medical consultation is recommended.';
  } else {
    recommendationText.textContent = 'No dengue detected. Continue monitoring symptoms if necessary.';
  }
}

function updateResultIcon(type) {
  const icon = document.getElementById('result-icon');
  if (!icon) return;
  icon.classList.remove('success', 'error', 'neutral');

  if (type === 'success') {
    icon.classList.add('success');
    icon.textContent = '✔';
  } else if (type === 'error') {
    icon.classList.add('error');
    icon.textContent = '✖';
  } else {
    icon.classList.add('neutral');
    icon.textContent = '⚕';
  }
}

function validateForm() {
  let valid = true;
  const fields = document.querySelectorAll('#prediction-form input, #prediction-form select');

  fields.forEach((field) => {
    const value = field.value.trim();
    if (field.required && !value) {
      setFieldError(field, 'This field is required.');
      valid = false;
      return;
    }

    if (field.type === 'number') {
      const numericValue = Number(value);
      if (value && (!Number.isFinite(numericValue) || numericValue < 0)) {
        setFieldError(field, 'Please enter a valid non-negative number.');
        valid = false;
        return;
      }
    }

    setFieldError(field, '');
  });

  return valid;
}

async function submitPrediction(event) {
  event.preventDefault();

  const form = document.getElementById('prediction-form');
  const errorBox = document.getElementById('form-error');
  const resultCard = document.getElementById('result-card');
  const resultStatus = document.getElementById('result-status');
  const resultText = document.getElementById('result-text');
  const confidenceText = document.getElementById('confidence-text');
  const guidanceText = document.getElementById('guidance-text');

  if (!validateForm()) {
    errorBox.textContent = 'Please complete all required fields with valid values.';
    return;
  }

  errorBox.textContent = '';
  resultStatus.textContent = 'Analyzing CBC report...';
  resultText.textContent = 'Preparing prediction';
  confidenceText.textContent = '0';
  setConfidenceRing(0);
  guidanceText.textContent = 'Please wait while the model evaluates the provided values.';
  resultCard.classList.remove('is-success', 'is-error', 'fade-in');
  resultCard.classList.add('animate-glow');
  updateResultIcon('neutral');
  showLoading(true);
  const formData = new FormData(form);
  renderCbcSummary(formData);
  updateAiSummary('Processing values, summary will appear with prediction.');
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (data.status === 'success') {
      resultStatus.textContent = 'Prediction ready';
      resultText.textContent = data.prediction;
      const confidence = Number(data.confidence_percent) || 0;
      resultCard.classList.remove('is-error');
      resultCard.classList.add('is-success');
      updateResultIcon('success');
      updateRiskAndRecommendation(confidence, data.prediction);
      animateNumber(confidenceText, confidence);
      setConfidenceRing(confidence);
      guidanceText.textContent = data.prediction === 'Dengue Positive'
        ? 'Please consult a medical professional for confirmation and follow-up care.'
        : 'The model predicts no dengue based on the provided CBC report.';
      updateAiSummary(data.prediction);
      renderAnalyticsDashboard(formData, data);
      renderMedicalReport(formData, data);

      const statuses = Object.keys(cbcReferenceData).map((name) => {
        const raw = formData.get(name);
        return getCbcStatus(name, raw ? Number(raw) : null).badgeClass;
      });
      const riskPosition = computeRiskPosition(confidence, statuses, data.prediction);
      const healthScore = computeHealthScore(formData, confidence);
      currentPredictionRecord = {
        reportPayload: buildReportPayload(formData, data),
        formValues: Object.fromEntries(formData.entries()),
        data: { ...data },
        prediction: data.prediction,
        confidence,
        riskLabel: riskPosition.label,
        healthScore
      };
      storeHistoryEntry(formData, data, healthScore, riskPosition.label);
    } else {
      resultStatus.textContent = 'Prediction failed';
      resultText.textContent = 'Unable to complete prediction';
      confidenceText.textContent = '0';
      setConfidenceRing(0);
      guidanceText.textContent = data.message || 'Please verify your inputs and try again.';
      resultCard.classList.remove('is-success');
      resultCard.classList.add('is-error');
      updateResultIcon('error');
      updateRiskAndRecommendation(0, 'Negative');
      updateAiSummary('Prediction was not completed. Please review the input values and try again.');
    }
  } catch (error) {
    console.error("FULL ERROR:", error);
    console.error(error.stack);

    alert(error.message);

    resultStatus.textContent = "Prediction failed";
    resultText.textContent = error.message;

    confidenceText.textContent = "0";
    setConfidenceRing(0);

    guidanceText.textContent = "Please check the browser console.";

    resultCard.classList.remove("is-success");
    resultCard.classList.add("is-error");

    updateResultIcon("error");
    updateRiskAndRecommendation(0, "Negative");
  }finally {
      showLoading(false);
      resultCard.classList.add('fade-in');
    }
}

document.addEventListener('DOMContentLoaded', () => {
  buildFormFields();

  const form = document.getElementById('prediction-form');
  if (form) {
    form.addEventListener('submit', submitPrediction);
  }

  applyTheme(getStoredTheme());
  renderHistory();

  const loadPositive = document.getElementById('load-positive-sample');
  if (loadPositive) {
    loadPositive.addEventListener('click', () => loadSampleData('positive'));
  }

  const loadNegative = document.getElementById('load-negative-sample');
  if (loadNegative) {
    loadNegative.addEventListener('click', () => loadSampleData('negative'));
  }

  const resetButton = document.getElementById('reset-form');
  if (resetButton) {
    resetButton.addEventListener('click', resetForm);
  }

  const themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.addEventListener('click', toggleTheme);
  }

  updateProjectInfo();

  const exportButton = document.getElementById('export-report');
  if (exportButton) {
    exportButton.addEventListener('click', exportPredictionJson);
  }

  const printButton = document.getElementById('print-report');
  if (printButton) {
    printButton.addEventListener('click', printMedicalReport);
  }

  const downloadButton = document.getElementById('download-report');
  if (downloadButton) {
    downloadButton.addEventListener('click', downloadMedicalReport);
  }

  const actionNewPrediction = document.getElementById('action-new-prediction');
  if (actionNewPrediction) {
    actionNewPrediction.addEventListener('click', () => {
      resetForm();
      document.getElementById('patient-info')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const actionLoadPositive = document.getElementById('action-load-positive');
  if (actionLoadPositive) {
    actionLoadPositive.addEventListener('click', () => loadSampleData('positive'));
  }

  const actionLoadNegative = document.getElementById('action-load-negative');
  if (actionLoadNegative) {
    actionLoadNegative.addEventListener('click', () => loadSampleData('negative'));
  }

  const actionResetDashboard = document.getElementById('action-reset-dashboard');
  if (actionResetDashboard) {
    actionResetDashboard.addEventListener('click', resetForm);
  }

  const actionPrintReport = document.getElementById('action-print-report');
  if (actionPrintReport) {
    actionPrintReport.addEventListener('click', printMedicalReport);
  }

  const actionDownloadReport = document.getElementById('action-download-report');
  if (actionDownloadReport) {
    actionDownloadReport.addEventListener('click', downloadMedicalReport);
  }

  const presentationToggle = document.getElementById('presentation-toggle');
  if (presentationToggle) {
    presentationToggle.addEventListener('click', togglePresentationMode);
  }
});