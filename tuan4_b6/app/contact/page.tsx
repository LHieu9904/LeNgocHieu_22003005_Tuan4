import { submitForm } from "./actions"

export default function ContactPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <form action={submitForm} style={{ width: "300px" }}>

        <h1>Contact Form</h1>

        <input
          name="name"
          placeholder="Name"
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <input
          name="email"
          placeholder="Email"
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <textarea
          name="message"
          placeholder="Message"
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit">Send</button>

      </form>
    </div>
  )
}