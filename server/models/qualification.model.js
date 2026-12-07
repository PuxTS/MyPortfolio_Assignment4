import mongoose from 'mongoose';
const QualificationSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  institution: { type: String, default: '' },
  date: { type: String, default: '' },
  description: { type: String, default: '' },
  completion: { type: Date },
}, { timestamps: true });
export default mongoose.model('Qualification', QualificationSchema);
