import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { motion } from "framer-motion";

const BOOKING_API_URL = import.meta.env.VITE_BOOKING_API_URL || "/api/send-booking-email";

const sessionOptions = [
  { value: "psychotherapy", label: "Psychotherapy", price: "2499" },
  { value: "vaastu-astrology", label: "Vaastu and Astrology", price: "3999" },
  { value: "combo", label: "Combo Session", price: "5599" },
] as const;

const genderOptions = ["Female", "Male", "Non-binary", "Prefer not to say"] as const;
const maritalStatusOptions = ["Single", "Married", "Divorced", "Widowed", "Other"] as const;

const bookingFormSchema = z.object({
  sessionType: z.enum(["psychotherapy", "vaastu-astrology", "combo"], {
    required_error: "Please select a session type.",
  }),
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  age: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0 && Number(val) < 150, {
    message: "Please enter a valid age",
  }),
  dob: z.string().min(1, {
    message: "Please enter your date of birth.",
  }),
  gender: z.string().min(1, {
    message: "Please select your gender.",
  }),
  maritalStatus: z.string().min(1, {
    message: "Please select your marital status.",
  }),
  phone: z.string().regex(/^[0-9]{10,15}$/, {
    message: "Please enter a valid phone number (10-15 digits).",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  occupation: z.string().min(2, {
    message: "Please enter your occupation.",
  }),
  location: z.string().min(2, {
    message: "Please enter your location.",
  }),
  preferredSessionDateTime: z.string().min(1, {
    message: "Please select your preferred session date and time.",
  }),
  reasonForSession: z.string().min(10, {
    message: "Please share your reason for session (at least 10 characters).",
  }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const Booking = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      sessionType: undefined,
      name: "",
      age: "",
      dob: "",
      gender: "",
      maritalStatus: "",
      phone: "",
      email: "",
      occupation: "",
      location: "",
      preferredSessionDateTime: "",
      reasonForSession: "",
    },
  });

  async function onSubmit(values: BookingFormValues) {
    setIsSubmitting(true);
    try {
      // Send email using the backend endpoint
      const response = await fetch(BOOKING_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionType: values.sessionType,
          name: values.name,
          age: values.age,
          dob: values.dob,
          gender: values.gender,
          maritalStatus: values.maritalStatus,
          phone: values.phone,
          email: values.email,
          occupation: values.occupation,
          location: values.location,
          preferredSessionDateTime: values.preferredSessionDateTime,
          reasonForSession: values.reasonForSession,
        }),
      });

      if (response.ok) {
        toast.success("Your booking request has been sent! We'll contact you soon.");
        form.reset();
      } else {
        const responseText = await response.text();
        let errorMessage = "Failed to send booking request. Please try again.";

        if (responseText) {
          try {
            const parsedError = JSON.parse(responseText) as { message?: string };
            errorMessage = parsedError.message || errorMessage;
          } catch {
            errorMessage = responseText;
          }
        }

        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("An error occurred. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Book Your Healing Session
              </h1>
              <p className="text-lg text-muted-foreground mb-2">
                Take the first step towards inner peace and transformation
              </p>
              <p className="text-base text-muted-foreground">Select your preferred session and share your details.</p>
            </div>

            <Card className="border border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Session Details</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll contact you to confirm your booking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="sessionType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Session Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-border/50 focus:border-primary">
                                <SelectValue placeholder="Select a session" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {sessionOptions.map((session) => (
                                <SelectItem key={session.value} value={session.value}>
                                  {session.label} - ₹{session.price}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Psychotherapy: ₹2,499 | Vaastu and Astrology: ₹3,999 | Combo: ₹5,599
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your full name" 
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your age" 
                              type="number"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormDescription>
                            We respect your privacy and use this information only for session customization
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dob"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-border/50 focus:border-primary">
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {genderOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {option}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="maritalStatus"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Marital Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-border/50 focus:border-primary">
                                <SelectValue placeholder="Select marital status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {maritalStatusOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {option}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="occupation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Occupation</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your occupation"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your phone number"
                              type="tel"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your email address"
                              type="email"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="City, State / Country"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="preferredSessionDateTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Session Date & Time</FormLabel>
                          <FormControl>
                            <Input
                              type="datetime-local"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="reasonForSession"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Reason for Session</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us what support you are looking for and what you hope to work on..."
                              rows={5}
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary resize-none"
                            />
                          </FormControl>
                          <FormDescription>
                            Share any specific areas you'd like to focus on during your session
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
                      <p className="text-sm font-semibold text-foreground mb-2">Session Includes:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>✓ Personalized session based on selected modality</li>
                        <li>✓ Customized approach based on your needs</li>
                        <li>✓ Professional guidance and support</li>
                      </ul>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-foreground font-semibold py-6"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Booking Request"}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By booking a session, you agree to our terms and conditions. 
                      <br />We'll contact you via email to confirm your booking and arrange the session.
                    </p>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 text-center text-muted-foreground"
            >
              <p>Have questions? Contact us at <span className="font-semibold text-foreground">care@yourinnerlight.in</span></p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Booking;
