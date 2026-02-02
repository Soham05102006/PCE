const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');

// Helper to check if Supabase is properly configured
const isSupabaseConfigured = () => {
    return process.env.SUPABASE_URL &&
        process.env.SUPABASE_URL !== 'your_supabase_url_here' &&
        process.env.SUPABASE_ANON_KEY &&
        process.env.SUPABASE_ANON_KEY !== 'your_supabase_anon_key_here';
};

// Lazy initialization of Supabase client
let supabase = null;
if (isSupabaseConfigured()) {
    supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
}

/**
 * POST /api/leaderboard/submit
 * Submit a new engineering project to the leaderboard
 */
router.post('/submit', async (req, res) => {
    try {
        const { title, description, blueprint, sustainabilityRating, carbonCredits, userName } = req.body;

        if (!title || !description) {
            return res.status(400).json({ error: 'Title and description are required' });
        }

        // Check if Supabase is configured
        if (!isSupabaseConfigured()) {
            // Return mock success if Supabase not configured
            return res.json({
                success: true,
                message: 'Project submitted (mock mode - configure Supabase for persistence)',
                project: { title, sustainabilityRating, carbonCredits }
            });
        }

        const { data, error } = await supabase
            .from('projects')
            .insert([
                {
                    title,
                    description,
                    blueprint,
                    sustainability_rating: sustainabilityRating || 0,
                    carbon_credits: carbonCredits || 0,
                    user_name: userName || 'Anonymous'
                }
            ])
            .select();

        if (error) throw error;

        // Update community stats
        await updateCommunityStats(carbonCredits || 0);

        res.json({ success: true, project: data[0] });
    } catch (error) {
        console.error('Error submitting project:', error);
        res.status(500).json({ error: 'Failed to submit project', details: error.message });
    }
});

/**
 * GET /api/leaderboard/top
 * Get top projects by sustainability rating
 */
router.get('/top', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;

        // Check if Supabase is configured
        if (!isSupabaseConfigured()) {
            // Return mock data if Supabase not configured
            return res.json({
                success: true,
                projects: [
                    {
                        id: '1',
                        title: 'Solar-Powered Water Purifier',
                        user_name: 'EcoWarrior',
                        sustainability_rating: 95,
                        carbon_credits: 150,
                        created_at: new Date().toISOString()
                    },
                    {
                        id: '2',
                        title: 'Plastic-to-Fuel Converter',
                        user_name: 'GreenTech',
                        sustainability_rating: 88,
                        carbon_credits: 120,
                        created_at: new Date().toISOString()
                    },
                    {
                        id: '3',
                        title: 'AI-Powered Waste Sorter',
                        user_name: 'TechSavior',
                        sustainability_rating: 82,
                        carbon_credits: 100,
                        created_at: new Date().toISOString()
                    }
                ]
            });
        }

        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('sustainability_rating', { ascending: false })
            .limit(limit);

        if (error) throw error;

        res.json({ success: true, projects: data });
    } catch (error) {
        console.error('Error fetching leaderboard:', error);
        res.status(500).json({ error: 'Failed to fetch leaderboard', details: error.message });
    }
});

/**
 * GET /api/leaderboard/stats
 * Get community statistics
 */
router.get('/stats', async (req, res) => {
    try {
        // Check if Supabase is configured
        if (!isSupabaseConfigured()) {
            // Return mock stats if Supabase not configured
            return res.json({
                success: true,
                stats: {
                    totalCarbonCredits: 5420,
                    totalProjects: 47,
                    lastUpdated: new Date().toISOString()
                }
            });
        }

        const { data, error } = await supabase
            .from('community_stats')
            .select('*')
            .single();

        if (error) throw error;

        res.json({
            success: true,
            stats: {
                totalCarbonCredits: data.total_carbon_credits,
                totalProjects: data.total_projects,
                lastUpdated: data.updated_at
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Failed to fetch stats', details: error.message });
    }
});

/**
 * Helper function to update community stats
 */
async function updateCommunityStats(carbonCredits) {
    try {
        if (!isSupabaseConfigured() || !supabase) {
            return;
        }

        const { data: currentStats } = await supabase
            .from('community_stats')
            .select('*')
            .single();

        if (currentStats) {
            await supabase
                .from('community_stats')
                .update({
                    total_carbon_credits: currentStats.total_carbon_credits + carbonCredits,
                    total_projects: currentStats.total_projects + 1,
                    updated_at: new Date().toISOString()
                })
                .eq('id', currentStats.id);
        }
    } catch (error) {
        console.error('Error updating community stats:', error);
    }
}

module.exports = router;
