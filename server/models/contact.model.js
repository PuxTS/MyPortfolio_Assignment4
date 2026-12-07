import mongoose from 'mongoose';
const ContactSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  contactNumber: { type: String, trim: true },
  emailAddress: { type: String, required: true, trim: true, lowercase: true },
  message: { type: String, required: true, trim: true },
}, { timestamps: true });
export default mongoose.model('Contact', ContactSchema);
