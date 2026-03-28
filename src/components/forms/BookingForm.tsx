import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, CheckCircle } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const configuredApiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

const getApiBaseUrl = () => {
  if (configuredApiBaseUrl) {
    return configuredApiBaseUrl;
  }

  if (typeof window === "undefined") {
    return "";
  }

  const { hostname } = window.location;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:5000";
  }

  return "";
};

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(7, "Phone is required").max(20),
  service: z.string().trim().min(1, "Please select a service").max(100),
  date: z.string().min(1, "Please select a date"),
  message: z.string().trim().max(1000).optional(),
});

type FormData = z.infer<typeof formSchema>;

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  message: "",
};

const BookingForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = formSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${getApiBaseUrl()}/api/booking`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(result.data),
      });

      const contentType = response.headers.get("content-type") || "";
      const rawBody = await response.text();
      const data = contentType.includes("application/json")
        ? JSON.parse(rawBody || "{}")
        : null;

      if (!response.ok) {
        const fallbackMessage = rawBody.includes("<!DOCTYPE html") || rawBody.includes("<html")
          ? "Booking endpoint was not found. Start the backend server and make sure it serves /api/booking."
          : "Failed to send booking";

        throw new Error(data?.message || fallbackMessage);
      }

      if (!data) {
        throw new Error("Server returned a non-JSON response. Check the backend server configuration.");
      }

      setSuccess(true);
      setFormData(initialFormData);
      setErrors({});

      toast({
        title: "Booking Submitted",
        description: "We'll contact you within 24 hours.",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong while sending your booking.";

      toast({
        title: "Booking Failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="py-12 text-center">
        <CheckCircle size={48} className="mx-auto mb-4 text-green-500" />
        <h3 className="mb-2 text-2xl font-bold text-green-600">Booking Confirmed</h3>
        <p className="text-muted-foreground">
          We've received your booking request. We'll contact you within 24 hours.
        </p>
        <Button className="mt-6 rounded-full" onClick={() => setSuccess(false)}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Full Name *</label>
          <Input
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={errors.name ? "border-destructive" : ""}
          />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Email *</label>
          <Input
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Phone *</label>
          <Input
            type="tel"
            placeholder="09123456789"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={errors.phone ? "border-destructive" : ""}
          />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Preferred Date *</label>
          <Input
            type="date"
            value={formData.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className={errors.date ? "border-destructive" : ""}
          />
          {errors.date && <p className="mt-1 text-xs text-destructive">{errors.date}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Service *</label>
        <Select value={formData.service} onValueChange={(value) => handleChange("service", value)}>
          <SelectTrigger className={errors.service ? "border-destructive" : ""}>
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="regular">Regular Cleaning</SelectItem>
            <SelectItem value="deep">Deep Cleaning</SelectItem>
            <SelectItem value="moveinout">Move In/Out Cleaning</SelectItem>
            <SelectItem value="office">Office Cleaning</SelectItem>
            <SelectItem value="postreno">Post-Renovation</SelectItem>
            <SelectItem value="eco">Eco-Friendly Clean</SelectItem>
          </SelectContent>
        </Select>
        {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Additional Notes</label>
        <Textarea
          placeholder="Any special requests or details..."
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          rows={4}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full rounded-full font-semibold"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 animate-spin" size={18} />
            Sending...
          </>
        ) : (
          "Submit Booking Request"
        )}
      </Button>
    </form>
  );
};

export default BookingForm;
