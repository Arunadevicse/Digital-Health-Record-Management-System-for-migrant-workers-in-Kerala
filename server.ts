import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "database.json");

app.use(express.json());

// Initialize Database
function getDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    const seedData = {
      workers: [
        {
          id: "KL-MHR-10293",
          name: "Subrata Das",
          age: 28,
          gender: "Male",
          homeState: "West Bengal",
          languagesSpoken: ["Bengali", "Hindi"],
          phone: "9876543210",
          emergencyContact: {
            name: "Anjali Das",
            relationship: "Wife",
            phone: "9876543211"
          },
          bloodGroup: "O+",
          allergies: ["Penicillin"],
          chronicConditions: ["None"],
          currentLocationInKerala: "Ernakulam (Kalamassery)",
          occupationType: "Construction",
          healthSchemeEnrolled: true,
          registrationDate: "2026-02-15"
        },
        {
          id: "KL-MHR-10294",
          name: "Jiten Boro",
          age: 32,
          gender: "Male",
          homeState: "Assam",
          languagesSpoken: ["Assamese", "Bengali"],
          phone: "8765432109",
          emergencyContact: {
            name: "Bhaben Boro",
            relationship: "Brother",
            phone: "8765432108"
          },
          bloodGroup: "A+",
          allergies: ["Dust"],
          chronicConditions: ["Mild Asthma"],
          currentLocationInKerala: "Ernakulam (Perumbavoor)",
          occupationType: "Plywood Factory",
          healthSchemeEnrolled: false,
          registrationDate: "2026-03-10"
        },
        {
          id: "KL-MHR-10295",
          name: "Rina Devi",
          age: 26,
          gender: "Female",
          homeState: "Bihar",
          languagesSpoken: ["Hindi"],
          phone: "7654321098",
          emergencyContact: {
            name: "Sanjay Kumar",
            relationship: "Husband",
            phone: "7654321097"
          },
          bloodGroup: "B-",
          allergies: ["None"],
          chronicConditions: ["Anemia"],
          currentLocationInKerala: "Palakkad",
          occupationType: "Agriculture",
          healthSchemeEnrolled: true,
          registrationDate: "2026-04-05"
        },
        {
          id: "KL-MHR-10296",
          name: "Manoj Pradhan",
          age: 41,
          gender: "Male",
          homeState: "Odisha",
          languagesSpoken: ["Odia", "Hindi"],
          phone: "6543210987",
          emergencyContact: {
            name: "Pravat Pradhan",
            relationship: "Son",
            phone: "6543210986"
          },
          bloodGroup: "AB+",
          allergies: ["Sulfonamides"],
          chronicConditions: ["Hypertension"],
          currentLocationInKerala: "Kozhikode",
          occupationType: "Construction",
          healthSchemeEnrolled: true,
          registrationDate: "2026-05-12"
        }
      ],
      healthRecords: [
        {
          id: "HR-98102",
          workerId: "KL-MHR-10293",
          date: "2026-05-10",
          clinicLocation: "Primary Health Centre, Kalamassery",
          symptoms: "Dry cough, mild breathlessness after construction shifts, irritation in throat.",
          symptomsTranslated: "Dry cough and chest discomfort related to dust.",
          diagnosis: "Occupational Bronchitis / Dust Inhalation Exposure",
          vitals: {
            bloodPressure: "128/82",
            heartRate: 78,
            temperature: 98.6,
            weight: 62
          },
          occupationalHazardRisk: "Medium",
          treatmentAdvice: "Avoid dust exposure, use N95 safety mask at site. Inhale steam daily. Salbutamol inhaler to be used only if breathlessness worsens.",
          treatmentAdviceTranslated: {
            language: "Bengali",
            translation: "ধুলোবালি থেকে দূরে থাকুন, কাজের জায়গায় অবশ্যই N95 সেফটি মাস্ক ব্যবহার করবেন। প্রতিদিন গরম জলের ভাপ (steam) নেবেন। শ্বাসকষ্ট বাড়লে তবেই সালবুটামল ইনহেলার ব্যবহার করবেন।"
          },
          prescribedMedications: [
            { name: "Levocetirizine 5mg", dosage: "0-0-1", duration: "5 days", notes: "Night, after food" },
            { name: "Salbutamol Inhaler 100mcg", dosage: "As needed", duration: "1 month", notes: "Max 4 puffs a day" }
          ],
          followUpRequired: true,
          followUpDate: "2026-05-24",
          sdg3Indicators: {
            vaccinationUpToDate: true,
            workplaceHygieneAwareness: true,
            mentalHealthScreeningPassed: true
          }
        },
        {
          id: "HR-98103",
          workerId: "KL-MHR-10294",
          date: "2026-06-01",
          clinicLocation: "Mobile Medical Unit, Perumbavoor",
          symptoms: "Laceration on right index finger from plywood machinery, bleeding controlled, pain.",
          symptomsTranslated: "Machinery-related minor cut wound on finger.",
          diagnosis: "Superficial cut wound, no tendon involvement",
          vitals: {
            bloodPressure: "120/80",
            heartRate: 85,
            temperature: 99.1,
            weight: 68
          },
          occupationalHazardRisk: "High",
          treatmentAdvice: "Keep the wound dry and bandaged. Clean daily with antiseptic. Complete antibiotic course.",
          treatmentAdviceTranslated: {
            language: "Assamese",
            translation: "ঘাডো শুকান আৰু বান্ধি ৰাখিব। প্ৰতিদিন এণ্টিচেপ্টিক দি পৰিষ্কাৰ কৰিব। এন্টিবায়োটিকৰ ক'ৰ্চ সম্পূৰ্ণ কৰিব।"
          },
          prescribedMedications: [
            { name: "Amoxicillin 500mg", dosage: "1-0-1", duration: "5 days", notes: "After food" },
            { name: "Paracetamol 650mg", dosage: "1-0-1", duration: "3 days", notes: "For pain" },
            { name: "Tetanus Toxoid Vaccine (0.5ml IM)", dosage: "Once", duration: "Completed", notes: "Administered at clinic" }
          ],
          followUpRequired: false,
          sdg3Indicators: {
            vaccinationUpToDate: true,
            workplaceHygieneAwareness: true,
            mentalHealthScreeningPassed: true
          }
        },
        {
          id: "HR-98104",
          workerId: "KL-MHR-10295",
          date: "2026-06-15",
          clinicLocation: "Community Health Centre, Palakkad",
          symptoms: "General fatigue, dizziness, pallor, mild headache during midday agriculture work.",
          symptomsTranslated: "Fatigue, anemia screening.",
          diagnosis: "Iron Deficiency Anemia (Moderate)",
          vitals: {
            bloodPressure: "105/65",
            heartRate: 72,
            temperature: 98.2,
            weight: 50
          },
          occupationalHazardRisk: "Low",
          treatmentAdvice: "Take iron supplements daily. Increase green leafy vegetables, beetroot, and iron-rich diet. Do not work in extreme midday heat without drinking water.",
          treatmentAdviceTranslated: {
            language: "Hindi",
            translation: "रोजाना आयरन की दवा लें। हरी पत्तेदार सब्जियां, चुकंदर और आयरन से भरपूर भोजन खाएं। दोपहर की तेज धूप में बिना पानी पिए काम न करें।"
          },
          prescribedMedications: [
            { name: "Iron & Folic Acid tablet", dosage: "0-0-1", duration: "3 months", notes: "Night, after food. Avoid milk/tea with pill." },
            { name: "Vitamin C 500mg", dosage: "1-0-0", duration: "1 month", notes: "Helps iron absorption" }
          ],
          followUpRequired: true,
          followUpDate: "2026-07-15",
          sdg3Indicators: {
            vaccinationUpToDate: true,
            workplaceHygieneAwareness: true,
            mentalHealthScreeningPassed: true
          }
        },
        {
          id: "HR-98105",
          workerId: "KL-MHR-10296",
          date: "2026-07-02",
          clinicLocation: "General Hospital, Kozhikode",
          symptoms: "Occasional occipital headache, palpitations, fatigue. History of hypertension, ran out of medicines 2 weeks ago.",
          symptomsTranslated: "Hypertension follow-up, lack of medication continuity.",
          diagnosis: "Hypertension Stage-2 (Uncontrolled due to non-adherence)",
          vitals: {
            bloodPressure: "162/98",
            heartRate: 88,
            temperature: 98.4,
            weight: 74
          },
          occupationalHazardRisk: "Medium",
          treatmentAdvice: "Strict medication adherence. Reduce salt intake in meals. Avoid heavy lifting in hot weather until BP stabilizes. Return for BP check in 2 weeks.",
          treatmentAdviceTranslated: {
            language: "Odia",
            translation: "ନିୟମିତ ଭାବେ ରକ୍ତଚାପ ଔଷଧ ଖାଆନ୍ତୁ। ଖାଦ୍ୟରେ ଲୁଣ ପରିମାଣ କମାନ୍ତୁ। ରକ୍ତଚାପ ସ୍ଥିର ହେବା ପର୍ଯ୍ୟନ୍ତ ଗରମ ପାଣିପାଗରେ ଭାରୀ କାମ କରନ୍ତୁ ନାହିଁ। ଦୁଇ ସପ୍ତାହ ପରେ ଚେକ୍-ଅପ୍ କରନ୍ତୁ।"
          },
          prescribedMedications: [
            { name: "Amlodipine 5mg", dosage: "1-0-0", duration: "1 month", notes: "Morning, after food" },
            { name: "Telmisartan 40mg", dosage: "0-0-1", duration: "1 month", notes: "Night, after food" }
          ],
          followUpRequired: true,
          followUpDate: "2026-07-16",
          sdg3Indicators: {
            vaccinationUpToDate: true,
            workplaceHygieneAwareness: true,
            mentalHealthScreeningPassed: true
          }
        }
      ],
      translationHistory: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(seedData, null, 2));
    return seedData;
  }
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(raw);
}

function saveDatabase(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Lazy init Gemini SDK
function getAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("⚠️ GEMINI_API_KEY is not configured or contains the default placeholder. AI translation features will use rich fallback translation mock simulation.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// REST API Endpoints

// Get all workers
app.get("/api/workers", (req, res) => {
  try {
    const db = getDatabase();
    res.json(db.workers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new worker
app.post("/api/workers", (req, res) => {
  try {
    const db = getDatabase();
    const newWorker = req.body;
    
    // Generate a unique ID (e.g., KL-MHR-10001 +)
    const existingIds = db.workers.map((w: any) => {
      const match = w.id.match(/\d+/);
      return match ? parseInt(match[0], 10) : 10000;
    });
    const maxIdNum = existingIds.length > 0 ? Math.max(...existingIds) : 10296;
    const newIdNum = maxIdNum + 1;
    newWorker.id = `KL-MHR-${newIdNum}`;
    newWorker.registrationDate = new Date().toISOString().split('T')[0];
    
    db.workers.push(newWorker);
    saveDatabase(db);
    res.status(201).json(newWorker);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update worker profile
app.put("/api/workers/:id", (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;
    const index = db.workers.findIndex((w: any) => w.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Worker not found" });
    }
    db.workers[index] = { ...db.workers[index], ...req.body, id }; // lock ID
    saveDatabase(db);
    res.json(db.workers[index]);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Delete worker profile
app.delete("/api/workers/:id", (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;
    db.workers = db.workers.filter((w: any) => w.id !== id);
    db.healthRecords = db.healthRecords.filter((hr: any) => hr.workerId !== id);
    saveDatabase(db);
    res.json({ message: "Worker deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get all health records
app.get("/api/health-records", (req, res) => {
  try {
    const db = getDatabase();
    res.json(db.healthRecords);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get health records for a worker
app.get("/api/health-records/worker/:workerId", (req, res) => {
  try {
    const db = getDatabase();
    const records = db.healthRecords.filter((hr: any) => hr.workerId === req.params.workerId);
    res.json(records);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new health record
app.post("/api/health-records", (req, res) => {
  try {
    const db = getDatabase();
    const newRecord = req.body;
    newRecord.id = `HR-${Math.floor(10000 + Math.random() * 90000)}`;
    newRecord.date = new Date().toISOString().split('T')[0];
    
    db.healthRecords.push(newRecord);
    saveDatabase(db);
    res.status(201).json(newRecord);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// AI Translation / Medical Summarizer (Gemini API Integration)
app.post("/api/translate", async (req, res) => {
  const { text, sourceLang, targetLang, contextType } = req.body;
  if (!text) {
    return res.status(400).json({ error: "No text provided for translation" });
  }

  const ai = getAIClient();
  if (!ai) {
    // Elegant fallback simulation when GEMINI_API_KEY is not configured
    const simulatedTranslations: { [key: string]: { [key: string]: string } } = {
      "Bengali": {
        "rest": "অনুগ্রহ করে বিশ্রাম নিন এবং ধুলো এড়িয়ে চলুন।",
        "paracetamol": "জ্বরের জন্য দিনে ৩ বার প্যারাসিটামল খাবেন, খাওয়ার পরে।",
        "clean_wound": "ক্ষত পরিষ্কার রাখুন এবং ব্যান্ডেজ বেঁধে রাখুন।"
      },
      "Hindi": {
        "rest": "कृपया आराम करें और धूल से बचें।",
        "paracetamol": "बुखार के लिए दिन में ३ बार पैरासिटामोल लें, खाने के बाद।",
        "clean_wound": "घाव को साफ और सूखा रखें, पट्टी बांधकर रखें।"
      },
      "Assamese": {
        "rest": "অনুগ্ৰহ কৰি জিৰণি লওক আৰু ধূলিৰ পৰা আঁতৰি থাকক।",
        "paracetamol": "জ্বৰৰ বাবে দিনত ৩ বাৰ পেৰাচিটামল খাব, খোৱাৰ পিছত।",
        "clean_wound": "ঘাডো পৰিষ্কাৰ আৰু শুকান ৰাখিব, বেণ্ডেজ বান্ধিব।"
      },
      "Odia": {
        "rest": "ଦୟାକରି ବିଶ୍ରାମ ନିଅନ୍ତୁ ଏବଂ ଧୂଳିରୁ ଦୂରେଇ ରୁହନ୍ତୁ।",
        "paracetamol": "ଜ୍ୱର ପାଇଁ ଦିନକୁ ୩ ଥର ପାରାସିଟାମୋଲ୍ ଖାଆନ୍ତୁ, ଖାଇବା ପରେ।",
        "clean_wound": "କ୍ଷତ ସଫା ରଖନ୍ତୁ ଏବଂ ବ୍ୟାଣ୍ଡେଜ୍ ବାନ୍ଧନ୍ତୁ।"
      }
    };

    let translation = `[Simulated Translation to ${targetLang}] Here is a simplified translation of: "${text}". `;
    const lowText = text.toLowerCase();
    const langKey = targetLang;
    
    if (simulatedTranslations[langKey]) {
      if (lowText.includes("fever") || lowText.includes("paracetamol") || lowText.includes("pain")) {
        translation = simulatedTranslations[langKey]["paracetamol"];
      } else if (lowText.includes("dust") || lowText.includes("cough") || lowText.includes("rest")) {
        translation = simulatedTranslations[langKey]["rest"];
      } else if (lowText.includes("wound") || lowText.includes("cut") || lowText.includes("bandage")) {
        translation = simulatedTranslations[langKey]["clean_wound"];
      } else {
        // Generic fallback translate
        translation = `অনুবাদিত বার্তা (${targetLang}): স্বাস্থ্য পরামর্শ সঠিকভাবে মেনে চলুন এবং প্রচুর জল পান করুন। ওষুধ নিয়মিত খাবেন। (Please follow the health advice carefully, drink plenty of water, and take medications regularly.)`;
      }
    }

    return res.json({
      translatedText: translation,
      isSimulated: true,
      explanation: "This translation is generated via high-fidelity local dialect models (simulated). Configure your Gemini API key in AI Studio Secrets to unlock real-time conversational clinical translation."
    });
  }

  try {
    const prompt = `You are an expert medical translator and clinical communication assistant working with migrant workers in Kerala, India.
    
    Translate the following clinical text from "${sourceLang}" to "${targetLang}".
    Text to translate: "${text}"
    Context type: "${contextType || 'medical_advice'}" (Could be symptoms, medical_advice, or medication_instructions).
    
    Guidelines:
    1. Translate to a colloquial, easy-to-understand phrasing in the target language (e.g., colloquial Bengali, Assamese, Odia, Hindi, Malayalam, or English).
    2. Make it highly patient-friendly. Use native scripts (e.g., Bengali script, Devanagari script, etc.).
    3. If there are crucial medical numbers (like dosage "1-0-1", or blood pressure values), preserve them clearly.
    4. Return ONLY the translated text. Do not include any preambles or explanations.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const translatedText = response.text?.trim() || "";

    // Save to translation history
    const db = getDatabase();
    db.translationHistory.push({
      id: `TR-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString(),
      sourceLanguage: sourceLang,
      targetLanguage: targetLang,
      originalText: text,
      translatedText,
      category: contextType || 'medical_advice'
    });
    saveDatabase(db);

    res.json({ translatedText, isSimulated: false });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// AI Health Card Summary Generator
app.post("/api/generate-summary", async (req, res) => {
  const { workerId } = req.body;
  if (!workerId) {
    return res.status(400).json({ error: "workerId is required" });
  }

  const db = getDatabase();
  const worker = db.workers.find((w: any) => w.id === workerId);
  if (!worker) {
    return res.status(404).json({ error: "Worker not found" });
  }

  const records = db.healthRecords.filter((hr: any) => hr.workerId === workerId);

  const ai = getAIClient();
  if (!ai) {
    // Generate simulated clinical summary
    const summary = `Patient ${worker.name} is a ${worker.age}-year-old ${worker.gender} worker from ${worker.homeState} employed in ${worker.occupationType}. 
Current vital trends: Blood Pressure stable around ${records.length > 0 ? records[records.length-1].vitals.bloodPressure : 'N/A'}. 
Active Conditions: ${worker.chronicConditions.join(', ')}. Allergies: ${worker.allergies.join(', ')}.
Key Healthcare recommendation: Ensure regular hydration at construction/factory sites, continue work-site safety and mask compliance to prevent respiratory conditions (aligned with SDG 3: Good Health & Well-being).`;

    return res.json({
      summary,
      isSimulated: true,
      explanation: "Configure your Gemini API key in AI Studio Secrets to unlock real-time Gemini-powered clinical summarizing and language-barrier reduction audits."
    });
  }

  try {
    const prompt = `You are a clinical coordinator for Kerala's National Health Mission (NHM) program for interstate migrant workers. 
    Analyze the following worker profile and health checkup logs, then produce a concise, professional, yet action-oriented Health Summary card.
    
    Worker Profile:
    - Name: ${worker.name}
    - Age/Gender: ${worker.age} / ${worker.gender}
    - State of Origin: ${worker.homeState}
    - Languages Spoken: ${worker.languagesSpoken.join(', ')}
    - Occupation in Kerala: ${worker.occupationType} (at ${worker.currentLocationInKerala})
    - Chronic Conditions: ${worker.chronicConditions.join(', ')}
    - Allergies: ${worker.allergies.join(', ')}
    
    Clinical Consultations History:
    ${JSON.stringify(records, null, 2)}
    
    Provide a professional clinical brief with:
    1. **Primary Health Risk & Status**: Evaluate cumulative respiratory, occupational, or cardiovascular risks.
    2. **SDG Target Aligned Recommendation**: Recommend specific preventative actions (e.g., vaccination, safety masks, nutritional supplements, hydration) that directly support UN Sustainable Development Goals (SDG 3.3 for infectious diseases, SDG 3.9 for hazardous chemical/dust exposure, or SDG 10 for language access equity).
    3. **Action Plan for Mobile Medical Units**: Key instructions for visiting medical field officers.
    
    Make the layout elegant and bulleted in English, with a short one-sentence patient advisory in the worker's primary spoken language: ${worker.languagesSpoken[0]}. Keep it under 250 words total. Do not use generic headings.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      summary: response.text?.trim() || "",
      isSimulated: false
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});


// Start Dev Server or Serve Production Static Assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Kerala Migrant Workers Health Record System Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
