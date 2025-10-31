import { Schema, model, Document, models, Model } from 'mongoose';
import { Event } from './event.model';

// Booking document interface
export interface IBooking extends Document {
  eventId: Schema.Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Booking schema definition
const bookingSchema = new Schema<IBooking>({
  eventId: {
    type: Schema.Types.ObjectId,
    ref: 'Event',
    required: [true, 'Event ID is required'],
    index: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    validate: {
      validator: (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      },
      message: 'Please enter a valid email address'
    }
  }
}, {
  timestamps: true
});

// Pre-save hook to verify event exists
bookingSchema.pre('save', async function(next) {
  if (this.isModified('eventId')) {
    const eventExists = await Event.findById(this.eventId);
    if (!eventExists) {
      return next(new Error('Referenced event does not exist'));
    }
  }
  next();
});

// Create or retrieve the model
export const Booking: Model<IBooking> = models.Booking || model<IBooking>('Booking', bookingSchema);