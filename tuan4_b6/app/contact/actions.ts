"use server"

export async function submitForm(formData: FormData) {

  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  if (!name || !email || !message) {
    console.log("Lỗi: thiếu thông tin")
    return
  }

  if (!email.includes("@")) {
    console.log("Lỗi: email không hợp lệ")
    return
  }

  console.log("Contact:", { name, email, message })
}