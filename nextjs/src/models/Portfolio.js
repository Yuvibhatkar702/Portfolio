import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'main' },
    profile: { type: mongoose.Schema.Types.Mixed, default: {} },
    stats: { type: [mongoose.Schema.Types.Mixed], default: [] },
    capabilities: { type: [mongoose.Schema.Types.Mixed], default: [] },
    projects: { type: [mongoose.Schema.Types.Mixed], default: [] },
    experiences: { type: [mongoose.Schema.Types.Mixed], default: [] },
    education: { type: [mongoose.Schema.Types.Mixed], default: [] },
    achievement: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.Portfolio ||
  mongoose.model('Portfolio', portfolioSchema);
