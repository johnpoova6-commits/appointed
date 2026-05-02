import { Link } from "react-router-dom";
import { Calendar, Clock, Video, MapPin, MoreVertical } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const upcomingAppointments = [
  {
    id: 1,
    doctor: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    date: "Dec 15, 2024",
    time: "10:00 AM",
    type: "In-Clinic",
    location: "Downtown Medical Center",
    status: "Confirmed",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    doctor: "Dr. Michael Chen",
    specialty: "Neurologist",
    date: "Dec 18, 2024",
    time: "2:00 PM",
    type: "Video Call",
    location: "Online",
    status: "Pending",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop",
  },
];

const pastAppointments = [
  {
    id: 3,
    doctor: "Dr. Emily Williams",
    specialty: "Pediatrician",
    date: "Dec 5, 2024",
    time: "11:30 AM",
    type: "In-Clinic",
    location: "Children's Health Clinic",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    doctor: "Dr. James Anderson",
    specialty: "Orthopedic Surgeon",
    date: "Nov 28, 2024",
    time: "3:00 PM",
    type: "In-Clinic",
    location: "Sports Medicine Center",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop",
  },
];

const AppointmentCard = ({ appointment, isPast = false }: { appointment: typeof upcomingAppointments[0]; isPast?: boolean }) => (
  <div className="card-hover p-5">
    <div className="flex flex-col sm:flex-row gap-4">
      <img
        src={appointment.image}
        alt={appointment.doctor}
        className="w-16 h-16 rounded-xl object-cover"
      />
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
          <div>
            <h3 className="font-heading font-semibold">{appointment.doctor}</h3>
            <p className="text-primary text-sm">{appointment.specialty}</p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                appointment.status === "Confirmed"
                  ? "bg-success/10 text-success"
                  : appointment.status === "Pending"
                  ? "bg-warning/10 text-warning"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {appointment.status}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {!isPast && (
                  <>
                    <DropdownMenuItem>Reschedule</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Cancel</DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem>View Details</DropdownMenuItem>
                {isPast && <DropdownMenuItem>Book Again</DropdownMenuItem>}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {appointment.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {appointment.time}
          </span>
          <span className="flex items-center gap-1">
            {appointment.type === "Video Call" ? (
              <Video className="w-4 h-4" />
            ) : (
              <MapPin className="w-4 h-4" />
            )}
            {appointment.location}
          </span>
        </div>

        {!isPast && appointment.type === "Video Call" && (
          <Button className="mt-4 bg-gradient-primary hover:opacity-90" size="sm">
            <Video className="w-4 h-4 mr-2" />
            Join Video Call
          </Button>
        )}
      </div>
    </div>
  </div>
);

const Appointments = () => {
  return (
    <Layout>
      <section className="bg-gradient-hero py-12">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold mb-2">My Appointments</h1>
              <p className="text-muted-foreground">Manage your upcoming and past appointments</p>
            </div>
            <Button className="bg-gradient-primary hover:opacity-90" asChild>
              <Link to="/doctors">Book New Appointment</Link>
            </Button>
          </div>

          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="upcoming">
                Upcoming ({upcomingAppointments.length})
              </TabsTrigger>
              <TabsTrigger value="past">
                Past ({pastAppointments.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {upcomingAppointments.length > 0 ? (
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <AppointmentCard key={appointment.id} appointment={appointment} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-card rounded-2xl">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-xl mb-2">No Upcoming Appointments</h3>
                  <p className="text-muted-foreground mb-4">Book an appointment with a doctor to get started.</p>
                  <Button className="bg-gradient-primary hover:opacity-90" asChild>
                    <Link to="/doctors">Find a Doctor</Link>
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="past">
              {pastAppointments.length > 0 ? (
                <div className="space-y-4">
                  {pastAppointments.map((appointment) => (
                    <AppointmentCard key={appointment.id} appointment={appointment} isPast />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-card rounded-2xl">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-xl mb-2">No Past Appointments</h3>
                  <p className="text-muted-foreground">Your appointment history will appear here.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Appointments;
