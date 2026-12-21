import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema({
  title: String,
  provider: String,
  link: String,
});

export default mongoose.models.Certification ||
  mongoose.model('Certification', certificationSchema);
