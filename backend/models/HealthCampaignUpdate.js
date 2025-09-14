const mongoose = require('mongoose');

const healthCampaignUpdateSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    contactInfo: { type: String, required: true },
    imagePath: { type: String, required: false },
    targetAudience: { type: String, required: false },
    campaignType: { type: String, required: false },
    registrationLink: { type: String, required: false },
    duration: { type: String, required: false },
    keyActivities: { type: String, required: false },
    expectedOutcomes: { type: String, required: false },
    organizerName: { type: String, required: false }
});

module.exports = mongoose.model('HealthCampaignUpdate', healthCampaignUpdateSchema);
