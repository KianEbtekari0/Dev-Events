import { Schema, model, Document, models, Model } from 'mongoose';
import slugify from 'slugify';

// Event document interface
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string; 
  time: string;
  mode: 'online' | 'offline' | 'hybrid';
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Event schema definition
const eventSchema = new Schema<IEvent>({
  title: { 
    type: String, 
    required: [true, 'Title is required'],
    trim: true 
  },
  slug: { 
    type: String, 
    unique: true,
    index: true 
  },
  description: { 
    type: String, 
    required: [true, 'Description is required'],
    trim: true 
  },
  overview: {
    type: String,
    required: [true, 'Overview is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Image URL is required'],
    trim: true
  },
  venue: {
    type: String,
    required: [true, 'Venue is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  date: {
    type: String,
    required: [true, 'Date is required'],
    trim: true
  },
  time: {
    type: String,
    required: [true, 'Time is required'],
    trim: true
  },
  mode: {
    type: String,
    required: [true, 'Event mode is required'],
    enum: ['online', 'offline', 'hybrid'],
    trim: true
  },
  audience: {
    type: String,
    required: [true, 'Target audience is required'],
    trim: true
  },
  agenda: {
    type: [String],
    required: [true, 'Agenda items are required'],
    validate: [(val: string[]) => val.length > 0, 'At least one agenda item is required']
  },
  organizer: {
    type: String,
    required: [true, 'Organizer is required'],
    trim: true
  },
  tags: {
    type: [String],
    required: [true, 'Tags are required'],
    validate: [(val: string[]) => val.length > 0, 'At least one tag is required']
  }
}, {
  timestamps: true
});

// Pre-save hook for slug generation and date/time normalization
eventSchema.pre('save', function(next) {
  // Only regenerate slug if title is modified
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }

  // Normalize date to ISO format
  if (this.isModified('date')) {
    const normalizedDate = new Date(this.date).toISOString().split('T')[0];
    this.date = normalizedDate;
  }

  // Normalize time to 24-hour format (HH:mm)
  if (this.isModified('time')) {
    const timeRegex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
    if (!timeRegex.test(this.time)) {
      return next(new Error('Time must be in HH:mm format'));
    }
  }

  next();
});

// Create or retrieve the model
export const Event: Model<IEvent> = models.Event || model<IEvent>('Event', eventSchema);