import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, CreditCard } from "lucide-react";

type Step = 1 | 2 | 3 | 4;

const services = [
  { name: "Regular Cleaning", price: 50 },
  { name: "Deep Cleaning", price: 120 },
  { name: "Move In/Out Cleaning", price: 150 },
  { name: "Office Cleaning", price: 100 },
];

const timeSlots = [
  "08:00 AM","09:00 AM","10:00 AM","11:00 AM","12:00 PM",
  "01:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM"
];

const MultiStepBookingForm = () => {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0].name,
    date: "",
    time: "",
    addOns: [] as string[],
  });

  const selectedService = services.find(s => s.name === formData.service);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddOnToggle = (addOn: string) => {
    setFormData((prev) => {
      if (prev.addOns.includes(addOn)) {
        return { ...prev, addOns: prev.addOns.filter(a => a !== addOn) };
      } else {
        return { ...prev, addOns: [...prev.addOns, addOn] };
      }
    });
  };

  const totalPrice =
    selectedService?.price || 0 + formData.addOns.length * 20;

  const handleSubmit = () => {
    // Here you would call your API / GHL webhook / payment
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-xl p-10 text-center shadow-lg"
        >
          <Check size={48} className="mx-auto text-green-500 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Thanks {formData.name}, your cleaning service is scheduled for {formData.date} at {formData.time}.
          </p>
          <Button onClick={() => setSubmitted(false)}>Book Another</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-20 px-4">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-card rounded-2xl shadow-xl w-full max-w-lg p-8"
      >
        {/* Step 1: Customer Info */}
        {step === 1 && (
          <>
            <h2 className="text-2xl font-bold mb-6">Customer Information</h2>
            <div className="flex flex-col gap-4">
              <Input
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Input
                name="phone"
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex justify-end mt-6">
              <Button onClick={() => setStep(2)}>Next</Button>
            </div>
          </>
        )}

        {/* Step 2: Select Service */}
        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold mb-6">Select Service</h2>
            <div className="flex flex-col gap-4">
              {services.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setFormData({ ...formData, service: s.name })}
                  className={`p-4 rounded-lg text-left border ${
                    formData.service === s.name ? "border-primary bg-primary/10" : "border-border"
                  }`}
                >
                  {s.name} - ${s.price}
                </button>
              ))}

              {/* Optional add-ons */}
              <div className="mt-4">
                <h3 className="font-medium mb-2">Add-ons ($20 each)</h3>
                <div className="flex flex-col gap-2">
                  {["Window Cleaning", "Fridge Cleaning", "Oven Cleaning"].map((addOn) => (
                    <label key={addOn} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.addOns.includes(addOn)}
                        onChange={() => handleAddOnToggle(addOn)}
                        className="accent-primary"
                      />
                      {addOn}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Next</Button>
            </div>
          </>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <>
            <h2 className="text-2xl font-bold mb-6">Select Date & Time</h2>
            <div className="flex flex-col gap-4">
              <Input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="p-3 border border-border rounded-lg w-full"
                required
              >
                <option value="">Select Time Slot</option>
                {timeSlots.map((time) => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button onClick={() => setStep(4)}>Next</Button>
            </div>
          </>
        )}

        {/* Step 4: Confirmation & Payment Placeholder */}
        {step === 4 && (
          <>
            <h2 className="text-2xl font-bold mb-6">Confirm & Pay</h2>
            <div className="text-sm text-muted-foreground mb-4">
              <p><strong>Service:</strong> {formData.service}</p>
              {formData.addOns.length > 0 && <p><strong>Add-ons:</strong> {formData.addOns.join(", ")}</p>}
              <p><strong>Date:</strong> {formData.date}</p>
              <p><strong>Time:</strong> {formData.time}</p>
              <p className="mt-2 font-medium text-lg">Total: ${totalPrice}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Button className="flex items-center justify-center gap-2">
                <CreditCard size={16} /> Proceed to Payment
              </Button>
            </div>
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
              <Button onClick={handleSubmit}>Confirm Booking</Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default MultiStepBookingForm;