import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookingForm from "@/components/forms/BookingForm";

type Props = {
  open: boolean;
  onClose: () => void;
};

const BookingModal = ({ open, onClose }: Props) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[90]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="fixed inset-x-0 top-6 z-[100] mx-auto w-[95%] max-w-3xl"
          >
            <div className="bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
              
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border">
                <div>
                  <h2 className="text-xl font-bold">
                    Book Your Cleaning
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Choose date, time, and service details
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-muted"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 max-h-[75vh] overflow-y-auto">
                <BookingForm />
              </div>

              {/* Footer */}
              <div className="border-t border-border p-4 bg-muted/40 text-xs text-muted-foreground">
                ✔ Transparent pricing • ✔ No hidden fees • ✔ Satisfaction guaranteed
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;