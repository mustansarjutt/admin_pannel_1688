import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";

import Step1Draft from "../components/product/Step1Draft";
import Step2Images from "../components/product/Step2Images";
import Step3Variants from "../components/product/Step3Variants";
import Step4Publish from "../components/product/Step4Publish";


export default function CreateProduct() {
  const { t } = useTranslation();
  
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));

  const steps = [
    { num: 1, title: t("product.draft", "Create Draft") },
    { num: 2, title: t("product.images", "Upload Images") },
    { num: 3, title: t("product.variants", "Add Variants") },
    { num: 4, title: t("product.publish", "Publish") },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 font-sans bg-gray-50/50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">{t("product.addProduct", "Add New Product")}</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">{t("product.addProductSubtitle", "Follow the steps to list a new item in your store.")}</p>
        </div>
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0 hidden sm:block"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-orange-500 rounded-full z-0 transition-all duration-300 hidden sm:block" style={{ width: `${((currentStep - 1) / 3) * 100}%` }}></div>
            {steps.map((step) => (
              <div key={step.num} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors border-4 border-gray-50/50 ${
                  currentStep >= step.num ? "bg-orange-500 text-white" : "bg-white text-gray-400 border-gray-200"
                }`}>
                  {currentStep > step.num ? <Check className="h-5 w-5" /> : step.num}
                </div>
                <span className={`text-xs font-bold mt-2 hidden sm:block ${currentStep >= step.num ? "text-gray-900" : "text-gray-400"}`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
          {currentStep === 1 && <Step1Draft onNext={nextStep} />}
          {currentStep === 2 && <Step2Images onNext={nextStep} />}
          {currentStep === 3 && <Step3Variants onNext={nextStep} />}
          {currentStep === 4 && <Step4Publish />}
        </div>
      </div>
    </div>
  );
}