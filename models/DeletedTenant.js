const mongoose = require("mongoose");

const deletedTenantSchema = new mongoose.Schema(
  {
    originalTenantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    tenantData: { type: mongoose.Schema.Types.Mixed, required: true },
    deletedAt: { type: Date, default: Date.now, index: true },
    deletionReason: { type: String, default: "manual" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DeletedTenant", deletedTenantSchema);
