import mongoose from 'mongoose';
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  image: { type: String, default: '' },
  role: { type: String, default: '' },
  outcome: { type: String, default: '' },
  description: { type: String, default: '' },
  completion: { type: Date },
}, { timestamps: true });
export default mongoose.model('Project', ProjectSchema);
