import React from "react";

// Step interface for TypeScript
interface Step {
  title: string;
  description: string;
  icon: string;
}

const ImageResizeSteps: React.FC = () => {
  const steps: Step[] = [
    {
      title: "1. Upload",
      description: "Upload your PNG photo to our image resizer.",
      icon: "📤",
    },
    {
      title: "2. Resize",
      description: "Choose a size template or enter your own dimensions.",
      icon: "📏",
    },
    {
      title: "3. Continue Editing",
      description: "Instantly download your resized PNG image or keep editing.",
      icon: "⚡",
    },
  ];

  return (
    <section className="w-full py-16 bg-pink-50">
      {/* Highlight Heading */}
      <div className="max-w-6xl mx-auto text-center mb-12 px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-pink-600">
          How to Resize a PNG Image in Three Simple Steps
        </h2>
      </div>

      {/* Steps Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
          >
            {/* Icon with circle background */}
            <div className="flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-pink-100 text-6xl">
              {step.icon}
            </div>

            {/* Step title */}
            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              {step.title}
            </h3>

            {/* Step description */}
            <p className="text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageResizeSteps;
