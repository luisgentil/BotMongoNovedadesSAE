import mongoose from "mongoose";

const NoticiasSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
      unique: true,
    },
    fecha: {
      type: String,
      required: true,
    },
    tipo:{
      type: String,
      required: true,
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Noticias", NoticiasSchema);
