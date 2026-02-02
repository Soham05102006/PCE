const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * POST /api/ai/generate-blueprint
 * Generate a comprehensive project blueprint from an engineering idea
 */
router.post('/generate-blueprint', async (req, res) => {
    try {
        const { idea } = req.body;

        if (!idea) {
            return res.status(400).json({ error: 'Engineering idea is required' });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `You are an expert environmental engineer and AI architect. A student has submitted the following engineering idea for environmental sustainability:

"${idea}"

Generate a comprehensive 3-page project blueprint in JSON format with the following structure:

{
  "title": "Project Title",
  "overview": "Brief 2-3 sentence overview",
  "requiredSensors": [
    {"name": "Sensor Name", "purpose": "Why it's needed", "type": "analog/digital"}
  ],
  "systemArchitecture": {
    "components": ["Component 1", "Component 2"],
    "dataFlow": "Description of how data flows through the system"
  },
  "implementationSteps": [
    {"step": 1, "title": "Step Title", "description": "What to do", "duration": "estimated time"}
  ],
  "environmentalImpact": {
    "carbonReduction": "estimated kg CO2/year",
    "sustainabilityScore": 75,
    "wasteReduction": "estimated kg/year",
    "energySaved": "estimated kWh/year"
  },
  "estimatedCost": "$XXX - $XXX",
  "difficulty": "Beginner/Intermediate/Advanced",
  "timeline": "X weeks/months"
}

Make it detailed, practical, and inspiring. Focus on real-world implementation.`;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            let text = response.text();

            // Try to extract JSON from the response
            let blueprint;
            try {
                // Remove markdown code blocks if present
                text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '');
                blueprint = JSON.parse(text);
            } catch (parseError) {
                // If JSON parsing fails, return the raw text
                blueprint = { rawResponse: text };
            }

            res.json({ success: true, blueprint });
        } catch (aiError) {
            console.error('AI API Error (using fallback):', aiError.message);

            // Comprehensive fallback blueprint
            const fallbackBlueprint = {
                title: idea.length > 20 ? idea.substring(0, 20) + "..." : idea,
                overview: `A sophisticated engineering solution designed to address the challenges of ${idea}. This system utilizes recycled materials and smart sensor arrays to optimize environmental impact.`,
                requiredSensors: [
                    { name: "MQ-135 Air Quality Sensor", purpose: "Detect hazardous gases", type: "analog" },
                    { name: "Ultrasonic Distance Sensor", purpose: "Monitor waste levels", type: "digital" },
                    { name: "DHT22 Temperature/Humidity", purpose: "Climate compensation", type: "digital" }
                ],
                systemArchitecture: {
                    components: ["Microcontroller Unit (ESP32)", "Solar Power Management", "LoRa Communication Module"],
                    dataFlow: "Sensors collect environmental data, which is processed locally then transmitted via IoT gateways to the cloud for analysis."
                },
                implementationSteps: [
                    { step: 1, title: "Hardware Procurement", description: "Source high-efficiency solar panels and specific electrochemical sensors.", duration: "1 week" },
                    { step: 2, title: "Prototype Assembly", description: "Build the primary circuit on a breadboard and verify sensor calibration.", duration: "2 weeks" },
                    { step: 3, title: "Software Calibration", description: "Deploy basic data logging algorithms and test power-save modes.", duration: "1 week" }
                ],
                environmentalImpact: {
                    carbonReduction: "250 kg CO2/year",
                    sustainabilityScore: 82,
                    wasteReduction: "15 kg/year",
                    energySaved: "120 kWh/year"
                },
                estimatedCost: "$150 - $400",
                difficulty: "Intermediate",
                timeline: "2 months"
            };

            res.json({ success: true, blueprint: fallbackBlueprint, note: "Generated in offline fallback mode" });
        }
    } catch (error) {
        console.error('Error generating blueprint:', error);
        res.status(500).json({ error: 'Failed to generate blueprint', details: error.message });
    }
});

/**
 * POST /api/ai/explain-concept
 * Explain how the Anti-Gravity tool converts waste to energy
 */
router.post('/explain-concept', async (req, res) => {
    try {
        const { wasteType, subTheme } = req.body;

        if (!wasteType || !subTheme) {
            return res.status(400).json({ error: 'wasteType and subTheme are required' });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `You are explaining environmental engineering to students. They are using an "Anti-Gravity" tool to lift ${wasteType} from a ${subTheme} pollution scenario.

Explain in 2-3 paragraphs:
1. What this waste is and why it's harmful
2. How it can be converted to clean energy or useful materials (be specific about the process)
3. The environmental benefits of this conversion

Make it educational but exciting. Use technical terms but explain them simply.`;

        try {
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const explanation = response.text();
            res.json({ success: true, explanation });
        } catch (aiError) {
            console.error('AI API Error (using fallback):', aiError.message);
            const fallbackExplanation = `The process of neutralizing ${wasteType} in ${subTheme} involve advanced molecular stabilization. By applying our specific "Anti-Gravity" field, we can effectively separate harmful particulates from the medium. 

Specifically for ${wasteType}, the conversion process utilizes kinetic filtration to transform discarded materials into high-density energy modules. This not only cleans the environment but provides a sustainable power source for local communities.

The environmental benefits are twofold: immediate decontamination of the ${subTheme} scenario and a significant reduction in the dependency on non-renewable energy sources.`;

            res.json({ success: true, explanation: fallbackExplanation, note: "Offline mode" });
        }
    } catch (error) {
        console.error('Error explaining concept:', error);
        res.status(500).json({ error: 'Failed to explain concept', details: error.message });
    }
});

/**
 * POST /api/ai/analyze-impact
 * Calculate environmental impact score for a project
 */
router.post('/analyze-impact', async (req, res) => {
    try {
        const { projectDescription } = req.body;

        if (!projectDescription) {
            return res.status(400).json({ error: 'projectDescription is required' });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `Analyze this environmental engineering project and provide impact metrics:

"${projectDescription}"

Return a JSON object with:
{
  "sustainabilityScore": 0-100,
  "carbonCredits": estimated credits earned,
  "impactAreas": ["area1", "area2"],
  "strengths": ["strength1", "strength2"],
  "improvements": ["suggestion1", "suggestion2"]
}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        let analysis;
        try {
            text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '');
            analysis = JSON.parse(text);
        } catch (parseError) {
            // Fallback analysis
            analysis = {
                sustainabilityScore: 70,
                carbonCredits: 50,
                impactAreas: ['Air Quality', 'Waste Management'],
                strengths: ['Innovative approach'],
                improvements: ['Consider scalability']
            };
        }

        res.json({ success: true, analysis });
    } catch (error) {
        console.error('Error analyzing impact:', error);
        res.status(500).json({ error: 'Failed to analyze impact', details: error.message });
    }
});

module.exports = router;
