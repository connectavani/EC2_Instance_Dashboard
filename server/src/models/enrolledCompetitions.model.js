import mongoose from 'mongoose';

const enrolledCompetitionsSchema = new mongoose.Schema(
  {
    competitionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Competition',
    },
    enrollmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Enrollment',
    },
    academic_year_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AcademicYear',
    },
    competition_period_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AcademicYear',
    },
  },
  { timestamps: true },
);

const enrolledCompetitionsModel = mongoose.model(
  'EnrolledCompetitions',
  enrolledCompetitionsSchema,
);

export default enrolledCompetitionsModel;
