//for validation
import z from "zod";

export const UserSchema = z.object({
  name: z.string({ required_error: "Name is required!"}).min(3, "Minimum 3 character is required !"),
  email: z.string({ required_error: "Email is required!"}).email("Invalid Email type!"),
  password: z.string({ required_error: "Password is required!"}).min(3, "Minimum 3 character is required !")
})
