import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, default: '' },
  category: { type: String, default: 'عمومی' },
}, { timestamps: true });

export default mongoose.models.Post || mongoose.model('Post', PostSchema);
