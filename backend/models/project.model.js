import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    fileId: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: 100,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
    },

    thumbnail: {
      type: imageSchema,
      default: null,
    },

    images: {
      type: [imageSchema],
      default: [],
      validate: {
        validator: (images) => images.length <= 10,
        message: "Maximum 10 images allowed",
      },
    },

    technologies: {
      type: [String],
      default: [],
    },

    liveUrl: {
      type: String,
      default: "",
    },

    githubUrl: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      enum: ["Frontend", "Backend", "Full Stack"],
      default: "Full Stack",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);
const Project = mongoose.model("Project", projectSchema);

export default Project;
