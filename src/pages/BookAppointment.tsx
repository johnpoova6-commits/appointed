import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, MapPin, Award, Clock, ChevronLeft, Check, CreditCard, Wallet } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

const doctor = {
  id: 1,
  name: "Dr. Sarah Johnson",
  specialty: "Cardiologist",
  experience: "15 Years",
  rating: 4.9,
  reviews: 234,
  location: "Downtown Medical Center",
  consultationFee: 150,
  image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
};

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
];

const BookAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reason: "",
  });

  const handleNext = () => {
    if (currentStep === 1 && (!selectedDate || !selectedTime)) {
      toast({
        title: "Please select date and time",
        description: "You must choose a date and time slot to proceed.",
        variant: "destructive",
      });
      return;
    }
    if (currentStep === 2 && (!formData.name || !formData.email || !formData.phone)) {
      toast({
        title: "Please fill all required fields",
        description: "Name, email and phone are required.",
        variant: "destructive",
      });
      return;
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirm = () => {
    toast({
      title: "Appointment Booked Successfully!",
      description: `Your appointment with ${doctor.name} is confirmed for ${selectedDate} at ${selectedTime}.`,
    });
    navigate("/account/appointments");
  };

  // Generate next 7 days
  const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        date: date.toISOString().split("T")[0],
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString("en-US", { month: "short" }),
      });
    }
    return days;
  };

  const steps = [
    { num: 1, title: "Select Date & Time" },
    { num: 2, title: "Patient Details" },
    { num: 3, title: "Confirm & Pay" },
  ];

  return (
    <Layout>
      <div className="bg-gradient-hero min-h-screen py-8">
        <div className="container-custom">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Progress Steps */}
              <div className="bg-card rounded-2xl p-6 mb-6 shadow-sm">
                <div className="flex justify-between">
                  {steps.map((step, i) => (
                    <div key={step.num} className="flex-1 relative">
                      <div className="flex items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                            currentStep >= step.num
                              ? "bg-gradient-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {currentStep > step.num ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            step.num
                          )}
                        </div>
                        {i < steps.length - 1 && (
                          <div
                            className={`flex-1 h-1 mx-2 rounded ${
                              currentStep > step.num ? "bg-primary" : "bg-secondary"
                            }`}
                          />
                        )}
                      </div>
                      <p className="text-sm mt-2 font-medium">{step.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Content */}
              <div className="bg-card rounded-2xl p-6 shadow-sm">
                {currentStep === 1 && (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-heading font-semibold mb-6">
                      Select Date & Time
                    </h2>

                    {/* Date Selection */}
                    <div className="mb-8">
                      <h3 className="font-medium mb-4">Choose Date</h3>
                      <div className="grid grid-cols-7 gap-2">
                        {getNextDays().map((day) => (
                          <button
                            key={day.date}
                            onClick={() => setSelectedDate(day.date)}
                            className={`p-3 rounded-xl text-center transition-all ${
                              selectedDate === day.date
                                ? "bg-gradient-primary text-primary-foreground"
                                : "bg-secondary hover:bg-primary-light"
                            }`}
                          >
                            <div className="text-xs">{day.day}</div>
                            <div className="text-lg font-semibold">{day.dayNum}</div>
                            <div className="text-xs">{day.month}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Selection */}
                    <div>
                      <h3 className="font-medium mb-4">Choose Time Slot</h3>
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 rounded-xl text-center text-sm font-medium transition-all ${
                              selectedTime === time
                                ? "bg-gradient-primary text-primary-foreground"
                                : "bg-secondary hover:bg-primary-light"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-heading font-semibold mb-6">
                      Patient Details
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="reason">Reason for Visit</Label>
                        <Input
                          id="reason"
                          placeholder="Brief description"
                          value={formData.reason}
                          onChange={(e) =>
                            setFormData({ ...formData, reason: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-heading font-semibold mb-6">
                      Confirm & Pay
                    </h2>

                    {/* Booking Summary */}
                    <div className="bg-secondary rounded-xl p-4 mb-6">
                      <h3 className="font-medium mb-3">Booking Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date</span>
                          <span className="font-medium">{selectedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Time</span>
                          <span className="font-medium">{selectedTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Patient</span>
                          <span className="font-medium">{formData.name}</span>
                        </div>
                        <div className="flex justify-between border-t pt-2 mt-2">
                          <span className="font-medium">Total Amount</span>
                          <span className="font-bold text-lg">${doctor.consultationFee}</span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <h3 className="font-medium mb-4">Payment Method</h3>
                      <RadioGroup
                        value={paymentMethod}
                        onValueChange={setPaymentMethod}
                        className="space-y-3"
                      >
                        <div className="flex items-center space-x-3 bg-secondary rounded-xl p-4">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                            <CreditCard className="w-5 h-5 text-primary" />
                            <span>Credit/Debit Card</span>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 bg-secondary rounded-xl p-4">
                          <RadioGroupItem value="wallet" id="wallet" />
                          <Label htmlFor="wallet" className="flex items-center gap-3 cursor-pointer flex-1">
                            <Wallet className="w-5 h-5 text-primary" />
                            <span>Digital Wallet</span>
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                  >
                    Back
                  </Button>
                  {currentStep < 3 ? (
                    <Button
                      className="bg-gradient-primary hover:opacity-90"
                      onClick={handleNext}
                    >
                      Continue
                    </Button>
                  ) : (
                    <Button
                      className="bg-gradient-accent hover:opacity-90"
                      onClick={handleConfirm}
                    >
                      Confirm & Pay ${doctor.consultationFee}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar - Doctor Info */}
            <div>
              <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-24">
                <h3 className="font-heading font-semibold mb-4">Booking With</h3>
                <div className="flex gap-4 mb-4">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{doctor.name}</h4>
                    <p className="text-primary text-sm">{doctor.specialty}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      {doctor.rating} ({doctor.reviews})
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-4 h-4" />
                    {doctor.experience} Experience
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {doctor.location}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Consultation Fee</span>
                    <span className="text-xl font-bold">${doctor.consultationFee}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookAppointment;
