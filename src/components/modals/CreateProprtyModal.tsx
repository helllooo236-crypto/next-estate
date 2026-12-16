"use client";

import React, { useState } from "react";
import Modal from "./Modals";
import { useCreatePropertyModalStore } from "@/store/userCreatePropertyModalStore";
import Button from "../ui/Button";

const STEPS = {
  TYPE: 0,
  LOCATION: 1,
  DETAILS: 2,
  FEATURES: 3,
  IMAGE: 4,
  PRICING: 5,
};

export default function CreateProprtyModal() {
  const [step, setSteps] = useState(STEPS.TYPE);
  const { isOpen, close } = useCreatePropertyModalStore();
  const stepTitle = () => {
    switch (step) {
      case STEPS.TYPE:
        return "Select property type";
      case STEPS.LOCATION:
        return "Where is theh property located ?";
      case STEPS.DETAILS:
        return "Share some basics about your property";
      case STEPS.FEATURES:
        return "Property Description";
      case STEPS.IMAGE:
        return "Upload an image";
      case STEPS.PRICING:
        return "Set Property Price";
    }
  };

  const createListing = async () => {};
  return (
    <Modal onClose={close} isOpen={isOpen} title="Create a new listing">
      <div className="mb-6 flex items-center justify-between text-sm text-gray-500">
        <span> Step {step + 1} of 6 </span>
        <span className="font-medium text-gray-700">{stepTitle()}</span>
      </div>
      <div className="mt-8 flex gap-3">
        {step > STEPS.TYPE && (
          <Button
            variant="outline"
            fullWidth
            onClick={() => setSteps((prev) => prev - 1)}
          >
            Back
          </Button>
        )}
        <Button
          fullWidth
          onClick={() =>
            step < STEPS.PRICING
              ? setSteps((prev) => prev + 1)
              : createListing()
          }
        ></Button>
      </div>
    </Modal>
  );
}
