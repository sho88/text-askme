import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { DashboardBottomNav } from "@/components/dashboard/DashboardBottomNav";
import { DashboardSearch } from "@/components/dashboard/DashboardSearch";
import { useEvents } from "@/hooks/useEvents";
import RoomsList from "@/components/rooms/RoomsList";
import HeaderComponent from "@/components/header";
import EmptyDashboard from "@/components/dashboard/EmptyDashboard";
import { auth0 } from "@/lib/auth0";
import GuestHeader from "@/components/header/GuestHeader";
import ReduceBrowserSize from "./reduce-browsing-size";

interface Room {
  _id: string;
  title?: string;
  description?: string;
}

export const getServerSideProps = async (context) => {
  const { req, res } = context;

  try {
    // Pass only 'req' instead of both 'req, res'
    const theSession = await auth0.getSession(req); 
    
    return {
      props: {
        session: theSession || null,
      },
    };
  } catch (err) {
    console.error(err, "Operation failed.");
    return { props: { session: null } };
  }
};

export default function DashboardPageComponent({ session }) {
  const [user, setUser] = useState(session?.user || null);
  const router = useRouter();
  const { eventId } = router.query;
  const { events } = useEvents(eventId, user);
  const [term, setTerm] = useState("");

  useEffect(() => {
    setUser(session?.user || null);
  }, [session]);

  const filteredRooms = useMemo(() => {
    // Ensure events is treated as an array to prevent crashes if it's undefined
    const list = Array.isArray(events) ? [...events] : [];
    const reverseOrder = list.reverse();

    if (term.trim().length < 1) {
      return reverseOrder;
    } else {
      return reverseOrder.filter((room: Room) => {
        const searchTerm = term.toLowerCase();
        const hasDescription = room.description?.toLowerCase().includes(searchTerm);
        const hasTitle = room.title?.toLowerCase().includes(searchTerm);
      
        return Boolean(hasDescription || hasTitle);
      });
    }
  }, [events, term]);

  // reverse array of events in room
  // if nothing has been entered, return original array of events
  // else, filter events (that's shown in dashboard) by input term

  const handleInput = (input) => setTerm(input);
  const handleRoomClick = (id: string) => router.push(`/events/${id}`);
  const handlePractice = () => router.push("/practicePusher");

  return (
    <div>
      <ReduceBrowserSize />
      {user ? (
        <div>
          <HeaderComponent />
          <DashboardSearch whenInput={handleInput} />
          {events.length > 0 ? (
            <RoomsList
              eventsProp={filteredRooms}
              whenRoomClick={handleRoomClick}
            />
          ) : (
            <EmptyDashboard />
          )}
          <DashboardBottomNav />
        </div>
      ) : (
        <div>
          <GuestHeader />
          <div className="dashboard-body-container">
            <div className="event__header">
              <br />
              <h1>Woah... ⛔✋</h1>
            </div>
            <br />
            <p>You will need to be signed in to get full access to Text QA.</p>
            <br />
            <button>
              <a href="/auth/login?returnTo=/dashboard">
                Login or sign up here
              </a>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


