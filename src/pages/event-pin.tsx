import { useRouter } from "next/router";
import Image from "next/image";
import "@/styles/main.css";
import { useState } from "react";

export default function EventPassword() {
  const router = useRouter();
  const [pin, setPin] = useState<number | any>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const formData = new FormData(e.target);
  //   const pin = formData.get("pin");

  //   try {
  //     const res = await fetch(`/api/verify-pin?pinCode=${pin}`);
  //     const result = await res.json();

  //     if (result.success) {
  //       router.push(`/events/${result.eventId}`); // redirecting to actual events [id] page
  //     } else {
  //       alert("Invalid PIN. Please check with your host.");
  //     }
  //   } catch (error) {
  //     console.error("Verification error:", error);
  //   }
  // };

  const handleSubmitTwo = async (e: any) => {
    e.preventDefault();

    try {
      setIsLoading(true)
      const res = await fetch(`/api/verify-pin?pinCode=${pin}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error("Error, there is no event with that pin.") &&
        alert("Invalid Pin. Pin may not exist.")
      }

      router.push(`/events/${data.eventId}`);
      console.log("Pin accepted. Welcome to the valid event page.")
    }
    catch (err) {
      console.error(err)
    }
    finally {
      setIsLoading(false)
      // setPin([])
    }
  }

  const handleClick = () => router.back();

  return (
    <div>
      <div className="head">
        <div className="head-container">
          <button onClick={handleClick} className="burger-menu-2">
            <Image
              className="verify-back-button"
              src="/images/back.png"
              width={25}
              height={23}
              alt="Back"
            />
          </button>
        </div>
      </div>

      <form className="pin-form" onSubmit={handleSubmitTwo}>
        <div className="pin-form__container">
          <input
            className="pin-form__input"
            inputMode="numeric"
            placeholder="Enter Pin (up to 6-digits)"
            type="password"
            maxLength="6"
            required
            // name="pin" // old formData method
            value={pin}
            onChange={(e: any) => setPin(e.target.value)}
          />
          <button type="submit">
            <b>Verify</b>
          </button>
        </div>
      </form>
    </div>
  );
}

// http://localhost:3000/events6a76b9391466839da81fe71b
// http://localhost:3000/events/6a76b9391466839da81fe71b